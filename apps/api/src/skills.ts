import { QUEUES, type DiscoveryJobPayload } from "@iae/shared-types";
import { skillPublishingRoom, skillServicesNeedingDiscovery, SKILL_DISCOVERY_CONFIG } from "@iae/database";
import type { AppContext } from "./context.js";

/**
 * Queue a discovery job for skill services that have no published actions yet. The normal pipeline then
 * re-tests each action live (5 samples, sequential) before publishing it. Jobs are spread out over time so
 * real sites are never hit in a burst, and at most BATCH sites are queued per pass, so a very large library
 * never floods the queue; the pass repeats every few hours until everything has had its turn.
 */
const BATCH = Number(process.env.SKILLS_QUEUE_BATCH ?? 6_000);
const EVERY_MS = 6 * 60 * 60_000;

async function pass(ctx: AppContext, log: (msg: string, extra?: Record<string, unknown>) => void): Promise<number> {
  const org = await ctx.db.query.organizations.findFirst({ where: (o, { eq }) => eq(o.slug, process.env.SKILLS_ORG_SLUG ?? "acme-labs") });
  if (!org) return 0;
  const room = await skillPublishingRoom(ctx.db);
  if (!room.ok) {
    log("skill publishing paused: database at its size limit (SKILLS_MAX_DB_MB)", { sizeMb: room.sizeMb, limitMb: room.limitMb });
    return 0;
  }
  const pending = await skillServicesNeedingDiscovery(ctx.db, org.id, BATCH);
  let i = 0;
  for (const svc of pending) {
    const config = { ...SKILL_DISCOVERY_CONFIG, serviceId: svc.id };
    const jobId = await ctx.runtime.discoveryStore.createJob(org.id, svc.id, config, "deterministic", "deterministic");
    const payload: DiscoveryJobPayload = { jobId, orgId: org.id };
    await ctx.queues.discovery.add(QUEUES.discovery, payload, { jobId, attempts: 2, backoff: { type: "exponential", delay: 10_000 }, delay: i++ * 3_000, removeOnComplete: 500, removeOnFail: 500, priority: 10 });
  }
  if (pending.length) log("queued skill discovery", { services: pending.length });
  return pending.length;
}

export async function queueSkillDiscovery(ctx: AppContext, log: (msg: string, extra?: Record<string, unknown>) => void): Promise<number> {
  const first = await pass(ctx, log);
  setInterval(() => {
    pass(ctx, log).catch((e: unknown) => log("skill discovery not queued", { error: (e as Error).message }));
  }, EVERY_MS).unref();
  return first;
}
