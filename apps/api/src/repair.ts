import { and, eq, inArray } from "drizzle-orm";
import { schema, type Database, type DrizzleDiscoveryStore } from "@iae/database";
import type { RepairScheduler } from "@iae/execution-engine";
import { DiscoveryJobRequestZ, QUEUES, type DiscoveryJobPayload } from "@iae/shared-types";
import type { Queue } from "bullmq";

/**
 * Self-repair: when a workflow is disabled after repeated structural failures, queue a repair discovery job
 * (sandbox only). The resulting workflow version is never published silently — it requires human approval.
 */
export class QueueRepairScheduler implements RepairScheduler {
  constructor(
    private readonly db: Database,
    private readonly store: DrizzleDiscoveryStore,
    private readonly queue: Queue,
  ) {}

  async scheduleRepair(orgId: string, actionId: string, reason: string): Promise<void> {
    const action = await this.db.query.actions.findFirst({ where: (a, { and, eq }) => and(eq(a.orgId, orgId), eq(a.id, actionId)) });
    if (!action) return;
    const open = await this.db
      .select({ id: schema.discoveryJobs.id })
      .from(schema.discoveryJobs)
      .where(
        and(
          eq(schema.discoveryJobs.orgId, orgId),
          inArray(schema.discoveryJobs.status, ["queued", "running"]),
          eq(schema.discoveryJobs.repairOfActionId, actionId),
        ),
      )
      .limit(1);
    if (open.length > 0) return; // a repair is already in flight
    const config = DiscoveryJobRequestZ.parse({ serviceId: action.serviceId, reason: "repair", repairOfActionId: actionId, mode: "sandbox", maxCandidates: 5 });
    const jobId = await this.store.createJob(orgId, action.serviceId, config, "deterministic", "deterministic");
    await this.db.insert(schema.auditLogs).values({ orgId, actor: "system:self-repair", action: "discovery.repair_queued", resource: action.key, outcome: "queued", details: { jobId, reason } });
    const payload: DiscoveryJobPayload = { jobId, orgId };
    await this.queue.add(QUEUES.discovery, payload, { jobId, attempts: 3, backoff: { type: "exponential", delay: 2000 }, removeOnComplete: 500, removeOnFail: 500 });
  }
}
