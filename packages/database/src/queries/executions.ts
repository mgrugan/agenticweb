import { and, desc, eq, sql, type SQL } from "drizzle-orm";
import type { DataProvenance, ExecutionDTO, ExecutionReceipt, ExecutionResultDTO, ExecutionStatus, ExecutionStrategy, FailureClass, Paginated } from "@iae/shared-types";
import type { Database } from "../client.js";
import { actions, executionReceipts, executions } from "../schema.js";

export function toExecutionDTO(e: typeof executions.$inferSelect, actionKey: string): ExecutionDTO {
  return {
    id: e.id,
    actionId: e.actionId,
    actionKey,
    agentId: e.agentId,
    workflowVersion: e.workflowVersion,
    status: e.status as ExecutionStatus,
    strategy: e.strategy as ExecutionStrategy,
    environment: e.environment as ExecutionDTO["environment"],
    costUsd: e.costUsd,
    durationMs: e.durationMs,
    failureClass: (e.failureClass as FailureClass | null) ?? null,
    error: e.error,
    output: e.output,
    provenance: e.provenance as DataProvenance,
    createdAt: e.createdAt.toISOString(),
  };
}

export async function listExecutions(
  db: Database,
  orgId: string,
  q: { actionId?: string; status?: string; source?: string; agentId?: string; limit: number; offset: number },
): Promise<Paginated<ExecutionDTO>> {
  const conds: SQL[] = [eq(executions.orgId, orgId)];
  // A key that is not an admin key only ever sees its own agent's executions.
  if (q.agentId !== undefined) conds.push(eq(executions.agentId, q.agentId));
  if (q.actionId) conds.push(eq(executions.actionId, q.actionId));
  if (q.status) conds.push(eq(executions.status, q.status));
  if (q.source) conds.push(eq(executions.source, q.source));
  const where = and(...conds);
  const [{ total }] = (await db.select({ total: sql<number>`count(*)` }).from(executions).where(where)) as [{ total: number }];
  const rows = await db
    .select({ e: executions, key: actions.key })
    .from(executions)
    .innerJoin(actions, eq(actions.id, executions.actionId))
    .where(where)
    .orderBy(desc(executions.createdAt))
    .limit(q.limit)
    .offset(q.offset);
  return { items: rows.map((r) => toExecutionDTO(r.e, r.key)), total: Number(total), limit: q.limit, offset: q.offset };
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export async function getExecutionResult(db: Database, orgId: string, id: string, agentId?: string): Promise<ExecutionResultDTO | null> {
  if (!UUID.test(id)) return null;
  const scope: SQL[] = [eq(executions.orgId, orgId), eq(executions.id, id)];
  if (agentId !== undefined) scope.push(eq(executions.agentId, agentId));
  const [row] = await db
    .select({ e: executions, key: actions.key, receipt: executionReceipts.receipt })
    .from(executions)
    .innerJoin(actions, eq(actions.id, executions.actionId))
    .leftJoin(executionReceipts, eq(executionReceipts.executionId, executions.id))
    .where(and(...scope))
    .limit(1);
  if (!row) return null;
  return { execution: toExecutionDTO(row.e, row.key), receipt: (row.receipt as ExecutionReceipt | null) ?? null, output: row.e.output };
}

export async function getReceipt(db: Database, orgId: string, executionId: string, agentId?: string): Promise<ExecutionReceipt | null> {
  if (!UUID.test(executionId)) return null;
  const conds: SQL[] = [eq(executionReceipts.orgId, orgId), eq(executionReceipts.executionId, executionId)];
  if (agentId !== undefined) conds.push(eq(executions.agentId, agentId));
  const [row] = await db
    .select({ r: executionReceipts.receipt })
    .from(executionReceipts)
    .innerJoin(executions, eq(executions.id, executionReceipts.executionId))
    .where(and(...conds))
    .limit(1);
  return (row?.r as ExecutionReceipt | undefined) ?? null;
}
