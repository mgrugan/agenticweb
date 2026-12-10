import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { and, eq, sql } from "drizzle-orm";
import { loadPacked, packedApiBase, skillsDir } from "@iae/integrations";
import type { DiscoveryJobRequest } from "@iae/shared-types";
import type { Database } from "./client.js";
import { actions, discoveryJobs, services } from "./schema.js";

/**
 * Registers the skill library (skills/<slug>/, written by the site agent) as services.
 * Each service points at its skill spec (`skill:<slug>`), so the engine executes from the
 * file in the repository. Publishing still goes through the normal discovery pipeline,
 * which re-tests every action before it reaches the registry.
 */
interface SkillFile {
  slug: string;
  name: string;
  category: string;
  apiBase: string;
  robots: string;
  generatedAt: string;
  actions: unknown[];
}

export function listSkills(dir = skillsDir()): SkillFile[] {
  if (!dir || !existsSync(join(dir, "index.json"))) return [];
  const index = JSON.parse(readFileSync(join(dir, "index.json"), "utf8")) as { skills: Array<{ slug: string }> };
  const out: SkillFile[] = [];
  for (const { slug } of index.skills) {
    const p = join(dir, slug, "skill.json");
    if (!existsSync(p)) continue;
    // Only the fields the sync needs: a skill file also holds every action, which adds up over thousands of sites.
    const f = JSON.parse(readFileSync(p, "utf8")) as SkillFile;
    out.push({ slug: f.slug, name: f.name, category: f.category, apiBase: f.apiBase, robots: f.robots, generatedAt: f.generatedAt, actions: [] });
  }
  // Sites that share one interface are stored one line each.
  for (const { kind, site } of loadPacked(dir).sites.values())
    out.push({ slug: site.s, name: site.n, category: site.c, apiBase: packedApiBase(kind, site), robots: site.r, generatedAt: site.t, actions: [] });
  return out;
}

export async function syncSkills(db: Database, orgId: string, dir = skillsDir()): Promise<{ registered: number; retired: number }> {
  const skills = listSkills(dir);
  // The library can hold tens of thousands of sites: write them in batches, and only touch rows that
  // actually changed, so a deploy with nothing new writes nothing.
  const row = (s: SkillFile) => ({
    orgId,
    slug: s.slug,
    name: s.name.slice(0, 120),
    category: s.category,
    baseUrl: s.apiBase,
    specUrl: `skill:${s.slug}`,
    targetType: "openapi",
    authorized: true,
    authorizationNote: `Public API, no login required. robots.txt: ${s.robots}. Learned by the site agent on ${s.generatedAt.slice(0, 10)}.`,
    allowedDomains: [new URL(s.apiBase).hostname],
    sandbox: false,
    provenance: "live",
  });
  for (let i = 0; i < skills.length; i += 250) {
    await db
      .insert(services)
      .values(skills.slice(i, i + 250).map(row))
      .onConflictDoUpdate({
        target: [services.orgId, services.slug],
        set: {
          name: sql`excluded.name`,
          category: sql`excluded.category`,
          baseUrl: sql`excluded.base_url`,
          specUrl: sql`excluded.spec_url`,
          targetType: sql`excluded.target_type`,
          authorized: sql`excluded.authorized`,
          authorizationNote: sql`excluded.authorization_note`,
          allowedDomains: sql`excluded.allowed_domains`,
          sandbox: sql`excluded.sandbox`,
          provenance: sql`excluded.provenance`,
          updatedAt: sql`now()`,
        },
        setWhere: sql`(${services.name}, ${services.category}, ${services.baseUrl}, ${services.specUrl}, ${services.targetType}, ${services.authorized}, ${services.authorizationNote}, ${services.allowedDomains}::text, ${services.sandbox}, ${services.provenance}) is distinct from (excluded.name, excluded.category, excluded.base_url, excluded.spec_url, excluded.target_type, excluded.authorized, excluded.authorization_note, excluded.allowed_domains::text, excluded.sandbox, excluded.provenance)`,
      });
  }
  // Skills removed from the library (e.g. pruned by newer quality rules) stop being offered. The current slugs go
  // over as one JSON value: a "not in (...)" list this long would exceed the database's parameter limit.
  const current = JSON.stringify(skills.map((s) => s.slug));
  const stale = await db
    .update(services)
    .set({ authorized: false, updatedAt: sql`now()` })
    .where(and(eq(services.orgId, orgId), sql`${services.specUrl} like 'skill:%'`, eq(services.authorized, true), sql`${services.slug} not in (select jsonb_array_elements_text(${current}::jsonb))`))
    .returning({ id: services.id });
  for (const { id } of stale) await db.update(actions).set({ status: "disabled" }).where(and(eq(actions.serviceId, id), eq(actions.status, "active")));
  return { registered: skills.length, retired: stale.length };
}

/** Discovery settings for skill services: sequential, polite validation (4 live samples per action, all must pass). */
export const SKILL_DISCOVERY_CONFIG = {
  depth: 1,
  maxComputeBudgetUsd: 1,
  maxCandidates: 10,
  modelProvider: "deterministic",
  parallelWorkers: 1,
  minValidation: { minSamples: 4, minWilsonLowerBound: 0.5 },
  mode: "sandbox",
  reason: "initial",
} as const satisfies Omit<DiscoveryJobRequest, "serviceId">;

/**
 * Publishing a site stores its tested actions, workflows and evidence, so a very large library needs disk.
 * Publishing pauses once the database passes SKILLS_MAX_DB_MB (default 12,000, for a 15 GB disk), before the disk
 * fills up; published sites keep working. Raise the limit after giving the database more disk.
 */
export async function skillPublishingRoom(db: Database): Promise<{ ok: boolean; sizeMb: number; limitMb: number }> {
  const limitMb = Number(process.env.SKILLS_MAX_DB_MB ?? 12_000);
  const [row] = (await db.execute(sql`select pg_database_size(current_database())::bigint as bytes`)) as unknown as Array<{ bytes: string | number }>;
  const sizeMb = Math.round(Number(row?.bytes ?? 0) / 1_048_576);
  return { ok: !(limitMb > 0) || sizeMb < limitMb, sizeMb, limitMb };
}

/** Skill services that have no published actions and no discovery job in the last day (at most `limit`, oldest first). */
export async function skillServicesNeedingDiscovery(db: Database, orgId: string, limit = 2_000): Promise<Array<{ id: string; slug: string }>> {
  const rows = await db
    .select({ id: services.id, slug: services.slug })
    .from(services)
    .where(
      and(
        eq(services.orgId, orgId),
        eq(services.authorized, true),
        sql`${services.specUrl} like 'skill:%'`,
        sql`not exists (select 1 from ${actions} a where a.service_id = ${services.id})`,
        sql`not exists (select 1 from ${discoveryJobs} j where j.service_id = ${services.id} and j.created_at > now() - interval '1 day')`,
      ),
    )
    .orderBy(services.createdAt)
    .limit(limit);
  return rows;
}
