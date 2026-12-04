import { and, desc, eq, isNull, or, sql } from "drizzle-orm";
import type { ExecutionStore, NewExecution, CompletedExecution, OutcomeRecord, ResolvedAction, StrategyStats } from "@iae/execution-engine";
import { DEFAULT_CONFIDENCE_POLICY, shouldDisable, updateConfidence } from "@iae/optimization-engine";
import type { PermissionGrant } from "@iae/policy-engine";
import type { DataProvenance, ExecutionRequest, ExecutionResultDTO, ExecutionStrategy, SchemaLite, SideEffect, WorkflowDefinition } from "@iae/shared-types";
import type { Database } from "../client.js";
import { actions, approvals, auditLogs, computeUsage, costRecords, executionReceipts, executions, permissions, services, verificationEvidence, workflowVersions } from "../schema.js";
import { getExecutionResult } from "../queries/executions.js";
import { NON_WORKFLOW_FAILURES } from "../stats.js";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export class DrizzleExecutionStore implements ExecutionStore {
  constructor(
    private readonly db: Database,
    private readonly confidencePolicy = DEFAULT_CONFIDENCE_POLICY,
  ) {}

  async resolveAction(orgId: string, action: string, service?: string): Promise<ResolvedAction | null> {
    const conds = [eq(actions.orgId, orgId), UUID.test(action) ? eq(actions.id, action) : eq(actions.key, action)];
    if (service) conds.push(or(eq(services.slug, service), sql`${services.id}::text = ${service}`)!);
    const [row] = await this.db
      .select({ a: actions, s: services, w: workflowVersions })
      .from(actions)
      .innerJoin(services, eq(services.id, actions.serviceId))
      .leftJoin(workflowVersions, eq(workflowVersions.id, actions.currentWorkflowId))
      .where(and(...conds))
      .limit(1);
    if (!row) return null;
    const statRows = (await this.db.execute(sql`
      select strategy,
        count(*) filter (where status = 'VERIFIED_SUCCESS') as s,
        count(*) filter (where status in ('VERIFIED_SUCCESS','UNKNOWN') or (status = 'FAILED' and coalesce(failure_class,'') not in (${sql.raw(NON_WORKFLOW_FAILURES.map((f) => `'${f}'`).join(","))}))) as n,
        avg(duration_ms) as lat, avg(cost_usd) as cost
      from (select * from executions where org_id = ${orgId} and action_id = ${row.a.id} and provenance <> 'seeded_demo' order by created_at desc limit 500) recent
      group by strategy`)) as unknown as Array<Record<string, unknown>>;
    const stats: Partial<Record<ExecutionStrategy, StrategyStats>> = {};
    for (const r of statRows) {
      stats[r.strategy as ExecutionStrategy] = { successes: Number(r.s), total: Number(r.n), avgLatencyMs: r.lat === null ? null : Number(r.lat), avgCostUsd: r.cost === null ? null : Number(r.cost) };
    }
    return {
      id: row.a.id,
      key: row.a.key,
      description: row.a.description,
      status: row.a.status,
      sideEffect: row.a.sideEffect as SideEffect,
      inputSchema: row.a.inputSchema as SchemaLite,
      outputSchema: (row.a.outputSchema as SchemaLite | null) ?? null,
      valueEstimateUsd: row.a.valueEstimateUsd,
      rawAgentCostUsd: row.a.rawAgentCostUsd,
      service: {
        id: row.s.id,
        slug: row.s.slug,
        baseUrl: row.s.baseUrl,
        sandbox: row.s.sandbox,
        authorized: row.s.authorized,
        rateLimitPerMinute: row.s.rateLimitPerMinute,
        approvedSelectors: row.s.approvedSelectors,
      },
      workflow: row.w ? { id: row.w.id, version: row.w.version, definition: row.w.definition as WorkflowDefinition, status: row.w.status } : null,
      stats,
      provenance: row.a.provenance as DataProvenance,
    };
  }

  async findByIdempotencyKey(orgId: string, agentId: string | null, key: string): Promise<ExecutionResultDTO | null> {
    const [row] = await this.db
      .select({ id: executions.id })
      .from(executions)
      .where(and(eq(executions.orgId, orgId), agentId ? eq(executions.agentId, agentId) : isNull(executions.agentId), eq(executions.idempotencyKey, key)))
      .limit(1);
    return row ? getExecutionResult(this.db, orgId, row.id) : null;
  }

  async getGrants(orgId: string, agentId: string | null): Promise<PermissionGrant[]> {
    const rows = await this.db
      .select()
      .from(permissions)
      .where(and(eq(permissions.orgId, orgId), agentId ? or(isNull(permissions.agentId), eq(permissions.agentId, agentId)) : isNull(permissions.agentId)));
    return rows.map((r) => ({ agentId: r.agentId, actionPattern: r.actionPattern, effect: r.effect as PermissionGrant["effect"], environment: r.environment as PermissionGrant["environment"] }));
  }

  async consumeApproval(orgId: string, approvalId: string, actionId: string): Promise<boolean> {
    if (!UUID.test(approvalId)) return false;
    const res = await this.db
      .update(approvals)
      .set({ consumedAt: new Date() })
      .where(and(eq(approvals.orgId, orgId), eq(approvals.id, approvalId), eq(approvals.actionId, actionId), eq(approvals.status, "approved"), eq(approvals.subject, "execution"), isNull(approvals.consumedAt)))
      .returning({ id: approvals.id });
    return res.length === 1;
  }

  async createApproval(input: { orgId: string; actionId: string; agentId: string | null; executionId: string; reason: string; request: ExecutionRequest }): Promise<string> {
    const [row] = await this.db
      .insert(approvals)
      .values({ orgId: input.orgId, actionId: input.actionId, agentId: input.agentId, executionId: input.executionId, subject: "execution", subjectId: input.executionId, reason: input.reason, request: input.request as unknown as Record<string, unknown> })
      .returning({ id: approvals.id });
    return row!.id;
  }

  async createExecution(rec: NewExecution): Promise<string> {
    const [row] = await this.db
      .insert(executions)
      .values({
        orgId: rec.orgId,
        agentId: rec.agentId,
        actionId: rec.actionId,
        workflowVersionId: rec.workflowVersionId,
        workflowVersion: rec.workflowVersion,
        strategy: rec.strategy,
        environment: rec.environment,
        inputs: rec.inputs,
        estimatedCostUsd: rec.estimatedCostUsd,
        idempotencyKey: rec.idempotencyKey,
        source: rec.source,
        provenance: rec.provenance,
        status: rec.status,
      })
      .returning({ id: executions.id });
    return row!.id;
  }

  async completeExecution(id: string, orgId: string, done: CompletedExecution): Promise<void> {
    await this.db.transaction(async (tx) => {
      const [exec] = await tx
        .update(executions)
        .set({
          status: done.status,
          output: capOutput(done.output),
          costUsd: done.costUsd,
          durationMs: done.durationMs,
          attempts: done.attempts,
          modelCalls: done.modelCalls,
          failureClass: done.failureClass,
          error: done.error,
          finishedAt: new Date(),
        })
        .where(and(eq(executions.id, id), eq(executions.orgId, orgId)))
        .returning();
      if (done.receipt) await tx.insert(executionReceipts).values({ orgId, executionId: id, receipt: done.receipt, receiptHash: done.receipt.receiptHash });
      if (done.evidence.length) await tx.insert(verificationEvidence).values(done.evidence.map((e) => ({ orgId, executionId: id, type: e.type, confirmed: e.confirmed, details: e.details ?? {} })));
      if (done.costUsd > 0 && exec) {
        await tx.insert(costRecords).values({ orgId, category: "execution", amountUsd: done.costUsd, actionId: exec.actionId, executionId: id, provenance: exec.provenance });
      }
      if (done.usage) {
        await tx.insert(computeUsage).values({ orgId, executionId: id, provider: done.usage.provider, model: done.usage.model, purpose: "execution", tokensIn: done.usage.tokensIn, tokensOut: done.usage.tokensOut, modelCalls: done.modelCalls, costUsd: done.usage.costUsd, provenance: done.usage.provenance });
      }
    });
  }

  async recordOutcome(o: OutcomeRecord): Promise<{ disabled: boolean; reason: string | null }> {
    if (!o.workflowVersionId || !["cached_workflow", "direct_api", "browser_workflow"].includes(o.strategy)) return { disabled: false, reason: null };
    if (o.failureClass && NON_WORKFLOW_FAILURES.includes(o.failureClass)) return { disabled: false, reason: null };
    return this.db.transaction(async (tx) => {
      const [a] = await tx.select().from(actions).where(eq(actions.id, o.actionId)).for("update");
      if (!a || a.currentWorkflowId !== o.workflowVersionId) return { disabled: false, reason: null };
      const outcome = o.status === "VERIFIED_SUCCESS" ? "success" : o.status === "UNKNOWN" ? "unknown" : "failure";
      const confidence = updateConfidence(a.confidence, outcome, this.confidencePolicy);
      const structural = o.status === "FAILED" && o.failureClass === "structural";
      const consecutive = outcome === "success" ? 0 : structural ? a.consecutiveFailures + 1 : a.consecutiveFailures;
      const [{ n }] = (await tx.execute(sql`select count(*)::int as n from executions where action_id = ${o.actionId} and workflow_version_id = ${o.workflowVersionId} and environment = ${o.environment} and status in ('VERIFIED_SUCCESS','FAILED','UNKNOWN')`)) as unknown as [{ n: number }];
      const decision = a.status === "disabled" ? { disable: false, reason: null } : shouldDisable({ consecutiveStructuralFailures: consecutive, confidence, totalSamples: Number(n) }, this.confidencePolicy);
      let status = a.status;
      if (decision.disable) status = "disabled";
      else if (a.status !== "disabled") status = confidence < 0.5 || consecutive > 0 ? "degraded" : "active";
      await tx
        .update(actions)
        .set({ confidence, consecutiveFailures: consecutive, status, updatedAt: new Date(), ...(outcome === "success" ? { lastValidatedAt: new Date() } : {}) })
        .where(eq(actions.id, o.actionId));
      if (decision.disable) await tx.update(workflowVersions).set({ status: "disabled" }).where(eq(workflowVersions.id, o.workflowVersionId!));
      return { disabled: decision.disable, reason: decision.reason };
    });
  }

  loadExecution(orgId: string, id: string): Promise<ExecutionResultDTO | null> {
    return getExecutionResult(this.db, orgId, id);
  }

  async audit(orgId: string, actor: string, action: string, resource: string, outcome: string, details: Record<string, unknown> = {}): Promise<void> {
    await this.db.insert(auditLogs).values({ orgId, actor, action, resource, outcome, details });
  }
}

export async function latestWorkflowFor(db: Database, actionId: string) {
  const [w] = await db.select().from(workflowVersions).where(eq(workflowVersions.actionId, actionId)).orderBy(desc(workflowVersions.version)).limit(1);
  return w ?? null;
}

/** Stored outputs are capped so a site that returns a huge payload cannot bloat the database. */
const MAX_OUTPUT_BYTES = 64_000;
export function capOutput(output: unknown): object | null {
  if (output === undefined || output === null) return null;
  const json = JSON.stringify(output);
  if (json === undefined) return null;
  if (Buffer.byteLength(json) <= MAX_OUTPUT_BYTES) return output as object;
  // A long list keeps as many whole items as fit, so it stays usable (e.g. a full day's TV schedule).
  if (Array.isArray(output)) {
    const kept: unknown[] = [];
    let size = 2;
    for (const item of output) {
      const n = Buffer.byteLength(JSON.stringify(item) ?? "null") + 1;
      if (size + n > MAX_OUTPUT_BYTES) break;
      kept.push(item);
      size += n;
    }
    return kept;
  }
  return { truncated: true, bytes: Buffer.byteLength(json), preview: json.slice(0, 2_000) };
}
