import { QUEUES, type DiscoveryJobPayload } from "@iae/shared-types";
import { skillPublishingRoom, skillServicesNeedingDiscovery, SKILL_DISCOVERY_CONFIG } from "@iae/database";
import type { Redis } from "ioredis";
import type { AppContext } from "./context.js";

/**
 * Queue a discovery job for skill services that have no published actions yet. The normal pipeline then
 * re-tests each action live (5 samples, sequential) before publishing it. Jobs are spread out over time so
 * real sites are never hit in a burst, and at most BATCH sites are queued per pass (every 15 minutes), so a very
 * large library never floods the small Redis the queue lives in.
 */
const BATCH = Number(process.env.SKILLS_QUEUE_BATCH ?? 1_500);
/** Jobs of one batch start this far apart. Each job is a different website, so no single site sees a burst. */
const SPACING_MS = Number(process.env.SKILLS_QUEUE_SPACING_MS ?? 1_000);
const EVERY_MS = 15 * 60_000;

/** Redis memory in use as a share of its limit (0 when it has no limit). */
async function redisFill(ctx: AppContext): Promise<number> {
  const redis = (await ctx.queues.discovery.client) as unknown as Redis;
  const info = await redis.info("memory");
  const used = Number(/used_memory:(\d+)/.exec(info)?.[1] ?? 0);
  const max = Number(/maxmemory:(\d+)/.exec(info)?.[1] ?? 0);
  return max > 0 ? used / max : 0;
}

/**
 * The queue lives in a small Redis. If it is nearly full (thousands of waiting jobs), workers can no longer
 * take jobs and retry in a tight loop that starves the whole process. Run before the workers start: when
 * Redis is over 60% full, the discovery queue is emptied; the sites are simply queued again later, in small batches.
 */
export async function relieveQueue(ctx: AppContext, log: (msg: string, extra?: Record<string, unknown>) => void): Promise<void> {
  const fill = await redisFill(ctx);
  if (fill < 0.6) return;
  const redis = (await ctx.queues.discovery.client) as unknown as Redis;
  let cursor = "0";
  let removed = 0;
  do {
    const [next, keys] = await redis.scan(cursor, "MATCH", `bull:${QUEUES.discovery}:*`, "COUNT", 1000);
    cursor = next;
    if (keys.length) removed += await redis.unlink(...keys);
  } while (cursor !== "0");
  log("discovery queue emptied: Redis was nearly full", { fillBefore: Math.round(fill * 100), keysRemoved: removed, fillAfter: Math.round((await redisFill(ctx)) * 100) });
}

async function pass(ctx: AppContext, log: (msg: string, extra?: Record<string, unknown>) => void): Promise<number> {
  const org = await ctx.db.query.organizations.findFirst({ where: (o, { eq }) => eq(o.slug, process.env.SKILLS_ORG_SLUG ?? "acme-labs") });
  if (!org) return 0;
  const room = await skillPublishingRoom(ctx.db);
  if (!room.ok) {
    log("skill publishing paused: database at its size limit (SKILLS_MAX_DB_MB)", { sizeMb: room.sizeMb, limitMb: room.limitMb });
    return 0;
  }
  // Never add to a queue that is filling up.
  if ((await redisFill(ctx)) > 0.5) {
    log("skill discovery not queued: Redis is over half full");
    return 0;
  }
  const pending = await skillServicesNeedingDiscovery(ctx.db, org.id, BATCH);
  let i = 0;
  for (const svc of pending) {
    const config = { ...SKILL_DISCOVERY_CONFIG, serviceId: svc.id };
    const jobId = await ctx.runtime.discoveryStore.createJob(org.id, svc.id, config, "deterministic", "deterministic");
    const payload: DiscoveryJobPayload = { jobId, orgId: org.id };
    await ctx.queues.discovery.add(QUEUES.discovery, payload, { jobId, attempts: 2, backoff: { type: "exponential", delay: 10_000 }, delay: i++ * SPACING_MS, removeOnComplete: 500, removeOnFail: 500, priority: 10 });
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
