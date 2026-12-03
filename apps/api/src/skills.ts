import { QUEUES, type DiscoveryJobPayload } from "@iae/shared-types";
import { skillServicesNeedingDiscovery, SKILL_DISCOVERY_CONFIG } from "@iae/database";
import type { AppContext } from "./context.js";

/**
 * After startup, queue a discovery job for every skill service that has no published actions yet.
 * The normal pipeline then re-tests each action live (5 samples, sequential) before publishing it.
 * Spread out over time so real sites are never hit in a burst.
 */
export async function queueSkillDiscovery(ctx: AppContext, log: (msg: string, extra?: Record<string, unknown>) => void): Promise<number> {
  const org = await ctx.db.query.organizations.findFirst({ where: (o, { eq }) => eq(o.slug, process.env.SKILLS_ORG_SLUG ?? "acme-labs") });
  if (!org) return 0;
  const pending = await skillServicesNeedingDiscovery(ctx.db, org.id);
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
