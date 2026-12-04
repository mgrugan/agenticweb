import { mapSite, type SiteMap } from "./crawl.js";
import { politeGet } from "./http.js";
import { categoryFor, learnFromSpec } from "./learn.js";
import { buildManifest, writeSkill, type SkillIndexEntry } from "./skill.js";
import { parse as parseYaml } from "yaml";
import { normaliseSpec, type ApiSpec } from "./spec.js";

export type Outcome =
  | { status: "learned"; slug: string; actions: number; entry: SkillIndexEntry }
  | { status: "skipped"; slug: string; reason: string };

export interface SiteJob {
  slug: string;
  specUrl: string;
  /** Already-built description (e.g. from an OpenSearch document); skips fetching specUrl. */
  prebuilt?: ApiSpec;
  categories: string[];
  homepage: string | null;
  source: "apis.guru" | "site" | "curated" | "researched" | "portal";
  /** Category to use as is (curated sites), instead of mapping directory categories. */
  category?: string;
}

/**
 * The full loop for one site:
 *   1. read its API description           (what can be done)
 *   2. map its website                    (robots.txt, pages, forms, search, published API docs)
 *   3. test each usable action live       (3 calls each, stable JSON, no errors)
 *   4. write the skill file               (skills/<slug>/: openapi.json, skill.json, SKILL.md)
 * Only GET (read) operations are ever called. Nothing is created, bought or changed on any site.
 */
export async function learnSite(job: SiteJob, outDir: string, opts: { mapPages?: number } = {}): Promise<Outcome> {
  let spec: ApiSpec;
  if (job.prebuilt) spec = job.prebuilt;
  else {
    let raw: unknown;
    try {
      const res = await politeGet(job.specUrl, { maxBytes: 8_000_000, timeoutMs: 30_000, accept: "application/json, application/yaml, text/yaml, */*;q=0.5" });
      if (res.status !== 200) return { status: "skipped", slug: job.slug, reason: `API description unavailable (HTTP ${res.status})` };
      raw = typeof res.body === "object" ? res.body : /^\s*(openapi|swagger)\s*:/m.test(res.text) ? parseYaml(res.text) : null;
      if (!raw) return { status: "skipped", slug: job.slug, reason: "not an API description" };
    } catch (e) {
      return { status: "skipped", slug: job.slug, reason: `API description unavailable (${(e as Error).message.slice(0, 80)})` };
    }
    try {
      spec = normaliseSpec(raw);
    } catch (e) {
      return { status: "skipped", slug: job.slug, reason: `unreadable API description (${(e as Error).message})` };
    }
  }
  if (!spec.ops.length) return { status: "skipped", slug: job.slug, reason: "no read operations" };
  if (spec.ops.every((o) => o.blocker)) return { status: "skipped", slug: job.slug, reason: spec.ops[0]!.blocker! };

  const category = job.category ?? categoryFor(job.categories);
  const siteKey = job.slug.replace(/-(com|org|net|io|gov|edu|co|info|dev|app|me|uk|de|fr)(?=-|$)/g, "").replace(/-/g, "_").replace(/^(\d)/, "n$1").slice(0, 20).replace(/_+$/, "");
  const learn = await learnFromSpec(spec, siteKey, category);
  if (!learn.learned.length) {
    const reasons = [...new Set(learn.rejected.map((r) => r.reason.replace(/\(.*\)/, "").trim()))].slice(0, 2).join("; ");
    return { status: "skipped", slug: job.slug, reason: reasons || "no action passed live testing" };
  }

  let map: SiteMap | null = null;
  if (job.homepage) {
    try {
      map = await mapSite(job.homepage, { maxPages: opts.mapPages ?? 3 });
    } catch {
      map = null;
    }
  }

  const manifest = buildManifest({ slug: job.slug, category, spec, homepage: job.homepage, source: { kind: job.source, url: job.specUrl }, learn, map });
  writeSkill(outDir, manifest, learn);
  return {
    status: "learned",
    slug: job.slug,
    actions: manifest.actions.length,
    entry: { slug: manifest.slug, name: manifest.name, category, homepage: manifest.homepage, apiBase: manifest.apiBase, actions: manifest.actions.length, generatedAt: manifest.generatedAt, ...(job.source === "curated" ? { featured: true } : {}) },
  };
}
