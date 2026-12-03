import { and, asc, desc, eq, inArray, lt, or, sql } from "drizzle-orm";
import type { CandidateRecord, DiscoveryServiceRecord, DiscoveryStore, JobPatch, PublishRequest, PublishResult } from "@iae/discovery-engine";
import type { DataProvenance, DiscoveryCandidateDTO, DiscoveryJobDTO, DiscoveryJobRequest, DiscoveryJobStatus, DiscoveryStage, SideEffect } from "@iae/shared-types";
import { flattenSteps } from "@iae/workflow-compiler";
import { buildReceipt } from "@iae/verification-engine";
import type { Database } from "../client.js";
import {
  actions,
  approvals,
  auditLogs,
  computeUsage,
  costRecords,
  discoveryCandidates,
  discoveryJobs,
  executionReceipts,
  executions,
  services,
  verificationEvidence,
  workflowSteps,
  workflowVersions,
} from "../schema.js";
import { iso } from "../stats.js";

const MAX_LOG = 400;

export class DrizzleDiscoveryStore implements DiscoveryStore {
  constructor(private readonly db: Database) {}

  async loadJob(jobId: string) {
    const [row] = await this.db.select({ j: discoveryJobs, s: services }).from(discoveryJobs).innerJoin(services, eq(services.id, discoveryJobs.serviceId)).where(eq(discoveryJobs.id, jobId)).limit(1);
    if (!row) return null;
    const service: DiscoveryServiceRecord = {
      id: row.s.id,
      orgId: row.s.orgId,
      slug: row.s.slug,
      name: row.s.name,
      category: row.s.category,
      baseUrl: row.s.baseUrl,
      specUrl: row.s.specUrl,
      targetType: row.s.targetType,
      authorized: row.s.authorized,
      allowedDomains: row.s.allowedDomains,
      sandbox: row.s.sandbox,
      approvedSelectors: row.s.approvedSelectors,
      rateLimitPerMinute: row.s.rateLimitPerMinute,
    };
    return { job: { id: row.j.id, orgId: row.j.orgId, serviceId: row.j.serviceId, status: row.j.status as DiscoveryJobStatus, config: row.j.config as DiscoveryJobRequest, costUsd: row.j.costUsd }, service };
  }

  async updateJob(jobId: string, patch: JobPatch, log?: { level: "info" | "warn" | "error"; message: string }): Promise<void> {
    const set: Record<string, unknown> = { ...patch };
    if (log) {
      const entry = JSON.stringify([{ at: new Date().toISOString(), level: log.level, message: log.message.slice(0, 1000) }]);
      set.log = sql`(case when jsonb_array_length(${discoveryJobs.log}) >= ${MAX_LOG} then ${discoveryJobs.log} - 0 else ${discoveryJobs.log} end) || ${entry}::jsonb`;
    }
    if (Object.keys(set).length === 0) return;
    await this.db.update(discoveryJobs).set(set).where(eq(discoveryJobs.id, jobId));
  }

  async isCancelRequested(jobId: string): Promise<boolean> {
    const [row] = await this.db.select({ c: discoveryJobs.cancelRequested }).from(discoveryJobs).where(eq(discoveryJobs.id, jobId)).limit(1);
    return row?.c ?? true;
  }

  async saveCandidate(orgId: string, jobId: string, c: CandidateRecord): Promise<string> {
    const [row] = await this.db
      .insert(discoveryCandidates)
      .values({ orgId, jobId, actionKey: c.actionKey, name: c.name, description: c.description, status: c.status, sideEffect: c.sideEffect, workflow: c.workflow, validation: c.validation, rejectionReason: c.rejectionReason, priorityScore: c.priorityScore, costUsd: c.costUsd })
      .returning({ id: discoveryCandidates.id });
    return row!.id;
  }

  async updateCandidate(id: string, patch: Partial<CandidateRecord>): Promise<void> {
    await this.db.update(discoveryCandidates).set(patch).where(eq(discoveryCandidates.id, id));
  }

  async recordUsage(u: { orgId: string; jobId: string; provider: string; model: string; purpose: string; tokensIn: number; tokensOut: number; costUsd: number; provenance: DataProvenance }): Promise<void> {
    const [job] = await this.db.select({ workerId: discoveryJobs.workerId }).from(discoveryJobs).where(eq(discoveryJobs.id, u.jobId)).limit(1);
    await this.db.insert(computeUsage).values({ orgId: u.orgId, jobId: u.jobId, workerId: job?.workerId ?? null, provider: u.provider, model: u.model, purpose: u.purpose, tokensIn: u.tokensIn, tokensOut: u.tokensOut, modelCalls: 1, costUsd: u.costUsd, provenance: u.provenance });
    await this.db.insert(costRecords).values({ orgId: u.orgId, category: "discovery", amountUsd: u.costUsd, jobId: u.jobId, provenance: u.provenance });
  }

  async spentTodayUsd(orgId: string): Promise<number> {
    const [r] = (await this.db.execute(sql`select coalesce(sum(amount_usd), 0) as s from cost_records where org_id = ${orgId} and category = 'discovery' and provenance = 'live' and created_at >= date_trunc('day', now())`)) as unknown as [{ s: number }];
    return Number(r.s);
  }

  async actionKeyById(orgId: string, actionId: string): Promise<string | null> {
    const [a] = await this.db.select({ key: actions.key }).from(actions).where(and(eq(actions.orgId, orgId), eq(actions.id, actionId))).limit(1);
    return a?.key ?? null;
  }

  async actionEstimates(orgId: string, keys: string[]) {
    if (!keys.length) return {};
    const rows = await this.db.select().from(actions).where(and(eq(actions.orgId, orgId), inArray(actions.key, keys)));
    const out: Record<string, { demand: number; value: number; currentSuccess: number | null }> = {};
    for (const r of rows) out[r.key] = { demand: r.demandEstimate, value: r.valueEstimateUsd, currentSuccess: r.status === "disabled" ? 0 : r.confidence };
    return out;
  }

  async publish(req: PublishRequest): Promise<PublishResult> {
    return this.db.transaction(async (tx) => {
      const searchText = [req.actionKey, req.actionKey.replace(/[._]/g, " "), req.name, req.description, req.category].join(" ");
      let [action] = await tx.select().from(actions).where(and(eq(actions.orgId, req.orgId), eq(actions.key, req.actionKey))).for("update");
      const current = action?.currentWorkflowId ? (await tx.select().from(workflowVersions).where(eq(workflowVersions.id, action.currentWorkflowId)))[0] : undefined;
      let result: PublishResult;
      if (current && current.hash === req.hash) {
        await tx.update(actions).set({ lastValidatedAt: new Date() }).where(eq(actions.id, action!.id));
        result = { actionId: action!.id, workflowId: current.id, version: current.version, status: "unchanged", approvalId: null };
      } else {
        if (!action) {
          [action] = await tx
            .insert(actions)
            .values({
              orgId: req.orgId,
              serviceId: req.serviceId,
              key: req.actionKey,
              name: req.name,
              category: req.category,
              description: req.description,
              inputSchema: req.inputSchema,
              outputSchema: req.outputSchema,
              requiredPermissions: [`execute:${req.actionKey}`, ...(req.sideEffect !== "read" ? [`write:${req.category}`] : [])],
              executionMethod: req.executionMethod,
              sideEffect: req.sideEffect,
              status: "candidate",
              verificationMethod: req.verificationMethod,
              provenance: req.provenance,
              searchText,
            })
            .returning();
        }
        const [{ maxV }] = (await tx.select({ maxV: sql<number>`coalesce(max(${workflowVersions.version}), 0)` }).from(workflowVersions).where(eq(workflowVersions.actionId, action!.id))) as [{ maxV: number }];
        const version = Number(maxV) + 1;
        const needsApproval = req.forceApproval || !!current;
        const definition = { ...req.workflow, version };
        const [wf] = await tx
          .insert(workflowVersions)
          .values({ orgId: req.orgId, actionId: action!.id, version, status: needsApproval ? "candidate" : "active", definition, hash: req.hash, createdBy: `discovery:${req.jobId}`, parentVersionId: current?.id ?? null, discoveryJobId: req.jobId, provenance: req.provenance })
          .returning();
        const flat = flattenSteps(definition.steps);
        if (flat.length) await tx.insert(workflowSteps).values(flat.map((s) => ({ workflowVersionId: wf!.id, ordinal: s.ordinal, stepType: s.stepType, definition: s.definition })));
        let approvalId: string | null = null;
        if (needsApproval) {
          const [ap] = await tx
            .insert(approvals)
            .values({
              orgId: req.orgId,
              actionId: action!.id,
              subject: "workflow_publish",
              subjectId: wf!.id,
              reason: req.forceApproval ? `repaired workflow v${version} validated in sandbox; replaces v${current?.version ?? "?"}` : `new workflow v${version} differs from active v${current?.version}`,
              request: { inputSchema: req.inputSchema, outputSchema: req.outputSchema, verificationMethod: req.verificationMethod, executionMethod: req.executionMethod, description: req.description },
            })
            .returning({ id: approvals.id });
          approvalId = ap!.id;
        } else {
          await tx.update(actions).set({ currentWorkflowId: wf!.id, status: "active", confidence: 0.6, consecutiveFailures: 0, lastValidatedAt: new Date(), updatedAt: new Date() }).where(eq(actions.id, action!.id));
        }
        result = { actionId: action!.id, workflowId: wf!.id, version, status: needsApproval ? "candidate" : "active", approvalId };
      }
      // Sandbox validation runs are stored as executions (environment=sandbox, source=discovery),
      // so sandbox and production reliability are reported separately from the same table.
      for (const run of req.validationRuns) {
        const [ex] = await tx
          .insert(executions)
          .values({
            orgId: req.orgId,
            actionId: result.actionId,
            workflowVersionId: result.workflowId,
            workflowVersion: result.version,
            status: run.status,
            strategy: req.executionMethod,
            environment: "sandbox",
            inputs: run.inputs,
            output: (run.output ?? null) as object | null,
            costUsd: run.costUsd,
            durationMs: run.durationMs,
            attempts: 1,
            failureClass: run.failureClass,
            source: "discovery",
            provenance: req.provenance,
            finishedAt: new Date(),
          })
          .returning({ id: executions.id, createdAt: executions.createdAt });
        const receipt = buildReceipt({
          executionId: ex!.id,
          actionId: result.actionId,
          actionKey: req.actionKey,
          workflowVersion: result.version,
          status: run.status,
          strategy: req.executionMethod,
          environment: "sandbox",
          executionCost: run.costUsd,
          estimatedCost: run.costUsd,
          durationMs: run.durationMs,
          attempts: 1,
          modelCalls: 0,
          evidence: run.evidence,
          failureClass: run.failureClass,
          error: null,
          idempotencyKey: null,
          issuedAt: ex!.createdAt.toISOString(),
        });
        await tx.insert(executionReceipts).values({ orgId: req.orgId, executionId: ex!.id, receipt, receiptHash: receipt.receiptHash });
        if (run.evidence.length) await tx.insert(verificationEvidence).values(run.evidence.map((e) => ({ orgId: req.orgId, executionId: ex!.id, type: e.type, confirmed: e.confirmed, details: e.details ?? {} })));
      }
      // Attribute this candidate's share of the job's discovery spend to the action (used for
      // amortisation). Totals are reported from the 'discovery' category, so this does not double count.
      if (req.discoveryCostUsd > 0) {
        await tx.insert(costRecords).values({ orgId: req.orgId, category: "attributed_discovery", amountUsd: req.discoveryCostUsd, actionId: result.actionId, jobId: req.jobId, provenance: req.provenance });
      }
      await tx.insert(auditLogs).values({ orgId: req.orgId, actor: `discovery:${req.jobId}`, action: "workflow.publish", resource: req.actionKey, outcome: result.status, details: { version: result.version, approvalId: result.approvalId } });
      return result;
    });
  }

  async markCandidatePublished(candidateId: string, res: PublishResult): Promise<void> {
    await this.db
      .update(discoveryCandidates)
      .set({ status: res.status === "candidate" ? "awaiting_approval" : "published", publishedActionId: res.actionId, publishedWorkflowId: res.workflowId })
      .where(eq(discoveryCandidates.id, candidateId));
  }

  /* ---------------------------------------------------------------- jobs */

  async createJob(orgId: string, serviceId: string, config: DiscoveryJobRequest, provider: string, provenance: DataProvenance): Promise<string> {
    const [row] = await this.db
      .insert(discoveryJobs)
      .values({ orgId, serviceId, config, provider, model: config.model ?? null, budgetUsd: config.maxComputeBudgetUsd, reason: config.reason, repairOfActionId: config.repairOfActionId ?? null, provenance, log: [{ at: new Date().toISOString(), level: "info", message: "job queued" }] })
      .returning({ id: discoveryJobs.id });
    return row!.id;
  }

  /**
   * Lease a job for a worker. Succeeds only if the job is queued, or running with an expired lease
   * (crashed worker). Guarantees a single active processor even if the queue redelivers.
   */
  async claimJob(jobId: string, workerId: string, leaseMs: number): Promise<boolean> {
    const res = await this.db
      .update(discoveryJobs)
      .set({ workerId, leaseExpiresAt: new Date(Date.now() + leaseMs) })
      .where(and(eq(discoveryJobs.id, jobId), eq(discoveryJobs.cancelRequested, false), or(eq(discoveryJobs.status, "queued"), and(eq(discoveryJobs.status, "running"), lt(discoveryJobs.leaseExpiresAt, new Date())))))
      .returning({ id: discoveryJobs.id });
    return res.length === 1;
  }

  async renewLease(jobId: string, workerId: string, leaseMs: number): Promise<boolean> {
    const res = await this.db
      .update(discoveryJobs)
      .set({ leaseExpiresAt: new Date(Date.now() + leaseMs) })
      .where(and(eq(discoveryJobs.id, jobId), eq(discoveryJobs.workerId, workerId)))
      .returning({ id: discoveryJobs.id });
    return res.length === 1;
  }

  async requestCancel(orgId: string, jobId: string): Promise<boolean> {
    const res = await this.db.update(discoveryJobs).set({ cancelRequested: true }).where(and(eq(discoveryJobs.orgId, orgId), eq(discoveryJobs.id, jobId), inArray(discoveryJobs.status, ["queued", "running"]))).returning({ status: discoveryJobs.status });
    if (res.length === 0) return false;
    if (res[0]!.status === "queued") {
      await this.updateJob(jobId, { status: "cancelled", finishedAt: new Date() }, { level: "warn", message: "cancelled before start" });
    } else {
      await this.updateJob(jobId, {}, { level: "warn", message: "cancellation requested" });
    }
    return true;
  }

  async getJob(orgId: string, jobId: string, withCandidates = true): Promise<DiscoveryJobDTO | null> {
    if (!/^[0-9a-f-]{36}$/i.test(jobId)) return null;
    const [row] = await this.db.select({ j: discoveryJobs, slug: services.slug }).from(discoveryJobs).innerJoin(services, eq(services.id, discoveryJobs.serviceId)).where(and(eq(discoveryJobs.orgId, orgId), eq(discoveryJobs.id, jobId))).limit(1);
    if (!row) return null;
    const dto = toJobDTO(row.j, row.slug);
    if (withCandidates) {
      const cands = await this.db.select().from(discoveryCandidates).where(eq(discoveryCandidates.jobId, jobId)).orderBy(desc(discoveryCandidates.priorityScore), asc(discoveryCandidates.actionKey));
      dto.candidates = cands.map(toCandidateDTO);
    }
    return dto;
  }

  async listJobs(orgId: string, limit = 50): Promise<DiscoveryJobDTO[]> {
    const rows = await this.db.select({ j: discoveryJobs, slug: services.slug }).from(discoveryJobs).innerJoin(services, eq(services.id, discoveryJobs.serviceId)).where(eq(discoveryJobs.orgId, orgId)).orderBy(desc(discoveryJobs.createdAt)).limit(limit);
    return rows.map((r) => toJobDTO(r.j, r.slug));
  }
}

export function toJobDTO(j: typeof discoveryJobs.$inferSelect, slug: string): DiscoveryJobDTO {
  return {
    id: j.id,
    serviceId: j.serviceId,
    serviceSlug: slug,
    status: j.status as DiscoveryJobStatus,
    stage: j.stage as DiscoveryStage,
    progress: j.progress,
    config: j.config as DiscoveryJobRequest,
    provider: j.provider,
    model: j.model,
    tokensIn: j.tokensIn,
    tokensOut: j.tokensOut,
    modelCalls: j.modelCalls,
    costUsd: j.costUsd,
    budgetUsd: j.budgetUsd,
    candidatesFound: j.candidatesFound,
    candidatesVerified: j.candidatesVerified,
    candidatesRejected: j.candidatesRejected,
    actionsPublished: j.actionsPublished,
    error: j.error,
    log: j.log,
    workerId: j.workerId,
    provenance: j.provenance as DataProvenance,
    createdAt: j.createdAt.toISOString(),
    startedAt: iso(j.startedAt),
    finishedAt: iso(j.finishedAt),
  };
}

export function toCandidateDTO(c: typeof discoveryCandidates.$inferSelect): DiscoveryCandidateDTO {
  return {
    id: c.id,
    jobId: c.jobId,
    actionKey: c.actionKey,
    name: c.name,
    description: c.description,
    status: c.status as DiscoveryCandidateDTO["status"],
    sideEffect: c.sideEffect as SideEffect,
    workflow: c.workflow,
    validation: c.validation,
    rejectionReason: c.rejectionReason,
    priorityScore: c.priorityScore,
    costUsd: c.costUsd,
    createdAt: c.createdAt.toISOString(),
  };
}
