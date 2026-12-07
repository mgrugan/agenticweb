import { and, eq, sql } from "drizzle-orm";
import type { Database } from "../client.js";
import { createRuntime } from "../runtime.js";
import { actions, services } from "../schema.js";
import { SKILL_DISCOVERY_CONFIG, skillPublishingRoom } from "../skills.js";
import { processDiscoveryJob } from "./discovery.js";

/**
 * Publish skill sites that have no live actions yet, right here during the deploy instead of waiting on
 * the background queue. Each site still goes through the full discovery pipeline: its actions are
 * re-tested live (5 samples each, one site at a time) before anything is published.
 * Uses the deterministic provider only, so it spends no model tokens. Stops at the deadline; anything
 * left over is picked up by the worker queue as before.
 */
export async function publishPendingSkills(db: Database, orgId: string, opts: { deadlineMs?: number; log?: (m: string) => void } = {}): Promise<{ published: number; failed: number; left: number }> {
  const log = opts.log ?? (() => undefined);
  const stop = Date.now() + (opts.deadlineMs ?? 240_000);
  const pending = await db
    .select({ id: services.id, slug: services.slug })
    .from(services)
    .where(
      and(
        eq(services.orgId, orgId),
        eq(services.authorized, true),
        sql`${services.specUrl} like 'skill:%'`,
        sql`not exists (select 1 from ${actions} a where a.service_id = ${services.id} and a.status = 'active')`,
      ),
    )
    .orderBy(services.createdAt)
    // Far more than fits in the deadline; the library itself can be much larger.
    .limit(500);
  if (!pending.length) return { published: 0, failed: 0, left: 0 };
  const room = await skillPublishingRoom(db);
  if (!room.ok) {
    log(`  publishing paused: the database is ${room.sizeMb} MB, at its ${room.limitMb} MB limit (SKILLS_MAX_DB_MB)`);
    return { published: 0, failed: 0, left: pending.length };
  }
  const runtime = createRuntime({ db, privateHostAllowlist: (process.env.PRIVATE_HOST_ALLOWLIST ?? "").split(",").map((s) => s.trim()).filter(Boolean), source: "worker" });
  const config = { workerId: "deploy-publisher", JOB_LEASE_MS: 60_000, privateHostAllowlist: [], GLOBAL_DAILY_BUDGET_USD: Number(process.env.GLOBAL_DAILY_BUDGET_USD ?? 2), COMPUTE_COST_PER_CALL_USD: 0.0002 };
  let published = 0;
  let failed = 0;
  let i = 0;
  for (; i < pending.length && Date.now() < stop; i++) {
    const svc = pending[i]!;
    try {
      const jobId = await runtime.discoveryStore.createJob(orgId, svc.id, { ...SKILL_DISCOVERY_CONFIG, serviceId: svc.id }, "deterministic", "deterministic");
      const out = await processDiscoveryJob({ jobId, orgId }, { runtime, config });
      const ok = out.status === "completed";
      if (ok) published++;
      else failed++;
      log(`  ${svc.slug}: ${out.status}${"reason" in out && out.reason ? ` (${String(out.reason).slice(0, 100)})` : ""}`);
    } catch (e) {
      failed++;
      log(`  ${svc.slug}: error ${(e as Error).message.slice(0, 120)}`);
    }
  }
  return { published, failed, left: pending.length - i };
}
