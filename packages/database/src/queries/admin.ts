import { and, desc, eq, isNull, sql } from "drizzle-orm";
import { generateApiKey, sha256 } from "@iae/policy-engine";
import type { AgentDTO, ApprovalDTO, AuditLogDTO, IntegrationDTO, PermissionGrantDTO } from "@iae/shared-types";
import type { Database } from "../client.js";
import { actions, agents, apiKeys, approvals, auditLogs, integrationConfigs, permissions, services, workflowVersions } from "../schema.js";
import { iso } from "../stats.js";

/* --------------------------------------------------------------- API keys */

export interface AuthContext {
  orgId: string;
  agentId: string | null;
  userId: string | null;
  keyId: string;
  scopes: string[];
  actor: string;
}

export async function authenticateApiKey(db: Database, rawKey: string): Promise<AuthContext | null> {
  if (!/^iae_[a-f0-9]{8}_[A-Za-z0-9_-]{20,}$/.test(rawKey)) return null;
  // The development keys are public (they are in the repository); a deployment with a real secret never accepts them.
  if (process.env.DEMO_KEY_SECRET && rawKey.endsWith("ForLocalDevelopmentOnly")) return null;
  const hash = sha256(rawKey);
  const [row] = await db
    .select({ k: apiKeys, agentName: agents.name })
    .from(apiKeys)
    .leftJoin(agents, eq(agents.id, apiKeys.agentId))
    .where(and(eq(apiKeys.keyHash, hash), isNull(apiKeys.revokedAt)))
    .limit(1);
  if (!row) return null;
  void db.update(apiKeys).set({ lastUsedAt: new Date() }).where(eq(apiKeys.id, row.k.id)).catch(() => undefined);
  return {
    orgId: row.k.orgId,
    agentId: row.k.agentId,
    userId: row.k.userId,
    keyId: row.k.id,
    scopes: row.k.scopes,
    actor: row.agentName ? `agent:${row.agentName}` : `key:${row.k.prefix}`,
  };
}

export async function createApiKey(db: Database, input: { orgId: string; agentId?: string | null; userId?: string | null; name: string; scopes: string[]; rawKey?: string }) {
  const gen = input.rawKey ? { key: input.rawKey, prefix: input.rawKey.split("_").slice(0, 2).join("_"), hash: sha256(input.rawKey) } : generateApiKey();
  const [row] = await db
    .insert(apiKeys)
    .values({ orgId: input.orgId, agentId: input.agentId ?? null, userId: input.userId ?? null, name: input.name, prefix: gen.prefix, keyHash: gen.hash, scopes: input.scopes })
    .onConflictDoNothing()
    .returning({ id: apiKeys.id });
  return { id: row?.id ?? null, key: gen.key, prefix: gen.prefix };
}

export async function listAgents(db: Database, orgId: string): Promise<AgentDTO[]> {
  const rows = await db.select().from(agents).where(eq(agents.orgId, orgId)).orderBy(agents.name);
  const keys = await db.select().from(apiKeys).where(eq(apiKeys.orgId, orgId));
  return rows.map((a) => ({
    id: a.id,
    name: a.name,
    description: a.description,
    createdAt: a.createdAt.toISOString(),
    apiKeys: keys.filter((k) => k.agentId === a.id).map((k) => ({ id: k.id, prefix: k.prefix, scopes: k.scopes, createdAt: k.createdAt.toISOString(), lastUsedAt: iso(k.lastUsedAt), revokedAt: iso(k.revokedAt) })),
  }));
}

export async function createAgent(db: Database, orgId: string, name: string, description: string | null) {
  const [row] = await db.insert(agents).values({ orgId, name, description }).returning();
  return row!;
}

export async function revokeApiKey(db: Database, orgId: string, keyId: string): Promise<boolean> {
  const res = await db.update(apiKeys).set({ revokedAt: new Date() }).where(and(eq(apiKeys.orgId, orgId), eq(apiKeys.id, keyId))).returning({ id: apiKeys.id });
  return res.length === 1;
}

/* ----------------------------------------------------------- permissions */

export async function listPermissions(db: Database, orgId: string): Promise<PermissionGrantDTO[]> {
  const rows = await db.select({ p: permissions, agentName: agents.name }).from(permissions).leftJoin(agents, eq(agents.id, permissions.agentId)).where(eq(permissions.orgId, orgId)).orderBy(desc(permissions.createdAt));
  return rows.map(({ p, agentName }) => ({ id: p.id, agentId: p.agentId, agentName, actionPattern: p.actionPattern, effect: p.effect as PermissionGrantDTO["effect"], environment: p.environment as PermissionGrantDTO["environment"], createdAt: p.createdAt.toISOString() }));
}

export async function createPermission(db: Database, orgId: string, g: { agentId: string | null; actionPattern: string; effect: string; environment: string }) {
  const [row] = await db.insert(permissions).values({ orgId, ...g }).returning({ id: permissions.id });
  return row!.id;
}

export async function deletePermission(db: Database, orgId: string, id: string): Promise<boolean> {
  const res = await db.delete(permissions).where(and(eq(permissions.orgId, orgId), eq(permissions.id, id))).returning({ id: permissions.id });
  return res.length === 1;
}

/* -------------------------------------------------------------- approvals */

export async function listApprovals(db: Database, orgId: string, status?: string): Promise<Array<ApprovalDTO & { subject: string; subjectId: string | null }>> {
  const rows = await db
    .select({ ap: approvals, key: actions.key })
    .from(approvals)
    .leftJoin(actions, eq(actions.id, approvals.actionId))
    .where(and(eq(approvals.orgId, orgId), status ? eq(approvals.status, status) : undefined))
    .orderBy(desc(approvals.createdAt))
    .limit(200);
  return rows.map(({ ap, key }) => ({
    id: ap.id,
    executionId: ap.executionId,
    actionKey: key ?? "unknown",
    reason: ap.reason,
    status: ap.status as ApprovalDTO["status"],
    requestedAt: ap.createdAt.toISOString(),
    decidedAt: iso(ap.decidedAt),
    decidedBy: ap.decidedBy,
    subject: ap.subject,
    subjectId: ap.subjectId,
  }));
}

/**
 * Decide an approval. Approving a `workflow_publish` activates the candidate version
 * (previous version is preserved as `superseded` and can be rolled back to).
 */
export async function decideApproval(db: Database, orgId: string, approvalId: string, decision: "approved" | "rejected", actor: string) {
  return db.transaction(async (tx) => {
    const [ap] = await tx.select().from(approvals).where(and(eq(approvals.orgId, orgId), eq(approvals.id, approvalId))).for("update");
    if (!ap) return { ok: false as const, error: "not_found" };
    if (ap.status !== "pending") return { ok: false as const, error: "already_decided" };
    await tx.update(approvals).set({ status: decision, decidedBy: actor, decidedAt: new Date() }).where(eq(approvals.id, ap.id));
    if (ap.subject === "workflow_publish" && ap.subjectId) {
      if (decision === "approved") await activateWorkflowVersion(tx as unknown as Database, orgId, ap.subjectId, actor, (ap.request as Record<string, unknown>) ?? {});
      else await tx.update(workflowVersions).set({ status: "rejected" }).where(eq(workflowVersions.id, ap.subjectId));
    }
    await tx.insert(auditLogs).values({ orgId, actor, action: `approval.${decision}`, resource: ap.subject, outcome: decision, details: { approvalId, subjectId: ap.subjectId } });
    return { ok: true as const, subject: ap.subject, subjectId: ap.subjectId, executionId: ap.executionId, request: ap.request };
  });
}

/** Make a specific (immutable) workflow version the active one — used for approval and rollback. */
export async function activateWorkflowVersion(db: Database, orgId: string, workflowId: string, actor: string, meta: Record<string, unknown> = {}) {
  const [wf] = await db.select().from(workflowVersions).where(and(eq(workflowVersions.orgId, orgId), eq(workflowVersions.id, workflowId)));
  if (!wf) throw new Error("workflow version not found");
  await db.update(workflowVersions).set({ status: "superseded" }).where(and(eq(workflowVersions.actionId, wf.actionId), sql`${workflowVersions.id} <> ${wf.id}`, sql`${workflowVersions.status} in ('active','disabled')`));
  await db.update(workflowVersions).set({ status: "active", approvedBy: actor }).where(eq(workflowVersions.id, wf.id));
  const def = wf.definition as { outputSchema?: unknown };
  await db
    .update(actions)
    .set({
      currentWorkflowId: wf.id,
      status: "active",
      confidence: 0.6,
      consecutiveFailures: 0,
      updatedAt: new Date(),
      ...(meta.inputSchema ? { inputSchema: meta.inputSchema } : {}),
      ...(def.outputSchema ? { outputSchema: def.outputSchema } : {}),
    })
    .where(eq(actions.id, wf.actionId));
  await db.insert(auditLogs).values({ orgId, actor, action: "workflow.activate", resource: wf.actionId, outcome: "active", details: { workflowId, version: wf.version } });
  return wf;
}

/* ------------------------------------------------------------------ audit */

export async function listAudit(db: Database, orgId: string, limit = 100): Promise<AuditLogDTO[]> {
  const rows = await db.select().from(auditLogs).where(eq(auditLogs.orgId, orgId)).orderBy(desc(auditLogs.createdAt)).limit(limit);
  return rows.map((r) => ({ id: r.id, actor: r.actor, action: r.action, resource: r.resource, outcome: r.outcome, details: r.details as Record<string, unknown>, createdAt: r.createdAt.toISOString() }));
}

/* ---------------------------------------------------------- integrations */

export async function listIntegrationConfigs(db: Database, orgId: string) {
  return db.select().from(integrationConfigs).where(eq(integrationConfigs.orgId, orgId));
}

export function integrationCatalog(configured: Array<{ protocol: string }>, catalog: ReadonlyArray<{ protocol: string; name: string; status: string; description: string }>): IntegrationDTO[] {
  return catalog.map((c) => ({ id: c.protocol, protocol: c.protocol, name: c.name, status: c.status as IntegrationDTO["status"], description: c.description, configured: configured.some((x) => x.protocol === c.protocol) }));
}

/* --------------------------------------------------------------- services */

export async function createService(db: Database, orgId: string, s: { slug: string; name: string; category: string; baseUrl: string; specUrl: string | null; targetType: string; allowedDomains: string[]; sandbox: boolean; authorized: boolean; authorizationNote: string | null; approvedSelectors?: string[] }) {
  const [row] = await db.insert(services).values({ orgId, ...s, approvedSelectors: s.approvedSelectors ?? [] }).returning();
  return row!;
}

export async function setServiceAuthorization(db: Database, orgId: string, id: string, authorized: boolean, note: string | null) {
  const res = await db.update(services).set({ authorized, authorizationNote: note, updatedAt: new Date() }).where(and(eq(services.orgId, orgId), eq(services.id, id))).returning({ id: services.id });
  return res.length === 1;
}

export async function findService(db: Database, orgId: string, idOrSlug: string) {
  const isUuid = /^[0-9a-f-]{36}$/i.test(idOrSlug);
  const [row] = await db.select().from(services).where(and(eq(services.orgId, orgId), isUuid ? eq(services.id, idOrSlug) : eq(services.slug, idOrSlug))).limit(1);
  return row ?? null;
}
