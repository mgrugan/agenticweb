import type { FastifyInstance } from "fastify";
import type { ZodTypeProvider } from "fastify-type-provider-zod";
import { z } from "zod";
import {
  createAgent,
  createApiKey,
  createPermission,
  decideApproval,
  deletePermission,
  integrationCatalog,
  listAgents,
  listApprovals,
  listAudit,
  listIntegrationConfigs,
  listPermissions,
  revokeApiKey,
} from "@iae/database";
import { PROTOCOL_CATALOG } from "@iae/integrations";
import { ApiScope } from "@iae/shared-types";
import type { AppContext } from "../context.js";
import { requireScope } from "../context.js";
import { ApiError, notFound } from "../errors.js";

export async function adminRoutes(app: FastifyInstance, ctx: AppContext) {
  const r = app.withTypeProvider<ZodTypeProvider>();
  const { db } = ctx;
  const Id = z.object({ id: z.string().uuid() });

  /* approvals ---------------------------------------------------------- */
  r.get("/v1/approvals", { schema: { tags: ["governance"], summary: "Human approval queue", querystring: z.object({ status: z.enum(["pending", "approved", "rejected"]).optional() }) } }, async (req) => {
    const a = requireScope(req, "admin", "workflows:write");
    return { items: await listApprovals(db, a.orgId, req.query.status) };
  });
  for (const decision of ["approve", "reject"] as const) {
    r.post(`/v1/approvals/:id/${decision}`, { schema: { tags: ["governance"], summary: `${decision} a pending approval (admin)`, params: Id } }, async (req) => {
      const a = requireScope(req, "admin");
      const res = await decideApproval(db, a.orgId, req.params.id, decision === "approve" ? "approved" : "rejected", a.actor);
      if (!res.ok) {
        if (res.error === "not_found") throw notFound("approval");
        throw new ApiError(409, "ALREADY_DECIDED", "approval was already decided");
      }
      return {
        ok: true,
        subject: res.subject,
        subjectId: res.subjectId,
        ...(res.subject === "execution" && decision === "approve" ? { next: "resubmit the execution request with approvalId set to this approval's id; it is single-use" } : {}),
      };
    });
  }

  /* permissions -------------------------------------------------------- */
  r.get("/v1/permissions", { schema: { tags: ["governance"], summary: "Permission grants (deny > require_approval > allow; default deny)" } }, async (req) => {
    const a = requireScope(req, "admin");
    return { items: await listPermissions(db, a.orgId) };
  });
  r.post(
    "/v1/permissions",
    {
      schema: {
        tags: ["governance"],
        summary: "Create a permission grant",
        body: z
          .object({
            agentId: z.string().uuid().nullable().default(null),
            actionPattern: z.string().regex(/^(\*\*|[a-z0-9_*-]+(\.[a-z0-9_*-]+)*(\.\*\*)?)$/i, "dotted action pattern, e.g. commerce.orders.* or **"),
            effect: z.enum(["allow", "deny", "require_approval"]),
            environment: z.enum(["sandbox", "production", "any"]).default("sandbox"),
          })
          .strict(),
      },
    },
    async (req, reply) => {
      const a = requireScope(req, "admin");
      if (req.body.agentId && !(await db.query.agents.findFirst({ where: (t, { and, eq }) => and(eq(t.orgId, a.orgId), eq(t.id, req.body.agentId!)) }))) throw notFound("agent");
      const id = await createPermission(db, a.orgId, req.body);
      await ctx.runtime.executionStore.audit(a.orgId, a.actor, "permission.create", req.body.actionPattern, req.body.effect, { ...req.body });
      reply.status(201);
      return { id };
    },
  );
  r.delete("/v1/permissions/:id", { schema: { tags: ["governance"], summary: "Delete a permission grant", params: Id } }, async (req) => {
    const a = requireScope(req, "admin");
    if (!(await deletePermission(db, a.orgId, req.params.id))) throw notFound("permission");
    await ctx.runtime.executionStore.audit(a.orgId, a.actor, "permission.delete", req.params.id, "deleted");
    return { ok: true };
  });

  /* agents & keys ------------------------------------------------------ */
  r.get("/v1/agents", { schema: { tags: ["governance"], summary: "Agents and their API keys (prefixes only)" } }, async (req) => {
    const a = requireScope(req, "admin");
    return { items: await listAgents(db, a.orgId) };
  });
  r.post("/v1/agents", { schema: { tags: ["governance"], summary: "Register an agent", body: z.object({ name: z.string().min(1).max(80), description: z.string().max(500).nullable().default(null) }).strict() } }, async (req, reply) => {
    const a = requireScope(req, "admin");
    const row = await createAgent(db, a.orgId, req.body.name, req.body.description);
    await ctx.runtime.executionStore.audit(a.orgId, a.actor, "agent.create", row.name, "created");
    reply.status(201);
    return { id: row.id, name: row.name, description: row.description, createdAt: row.createdAt.toISOString(), apiKeys: [] };
  });
  r.post(
    "/v1/agents/:id/keys",
    { schema: { tags: ["governance"], summary: "Issue a scoped API key (the raw key is returned once and stored only as a hash)", params: Id, body: z.object({ scopes: z.array(ApiScope).min(1).max(10) }).strict() } },
    async (req, reply) => {
      const a = requireScope(req, "admin");
      const agent = await db.query.agents.findFirst({ where: (t, { and, eq }) => and(eq(t.orgId, a.orgId), eq(t.id, req.params.id)) });
      if (!agent) throw notFound("agent");
      const scopes = [...new Set(req.body.scopes)];
      const key = await createApiKey(db, { orgId: a.orgId, agentId: agent.id, name: `${agent.name} key`, scopes });
      await ctx.runtime.executionStore.audit(a.orgId, a.actor, "api_key.create", agent.name, "created", { prefix: key.prefix, scopes });
      reply.status(201);
      return key;
    },
  );
  r.delete("/v1/api-keys/:id", { schema: { tags: ["governance"], summary: "Revoke an API key", params: Id } }, async (req) => {
    const a = requireScope(req, "admin");
    if (req.params.id === a.keyId) throw new ApiError(409, "SELF_REVOKE", "refusing to revoke the key used for this request");
    if (!(await revokeApiKey(db, a.orgId, req.params.id))) throw notFound("api key");
    await ctx.runtime.executionStore.audit(a.orgId, a.actor, "api_key.revoke", req.params.id, "revoked");
    return { ok: true };
  });

  /* audit & integrations ----------------------------------------------- */
  r.get("/v1/audit-logs", { schema: { tags: ["governance"], summary: "Audit log", querystring: z.object({ limit: z.coerce.number().int().min(1).max(500).default(100) }) } }, async (req) => {
    const a = requireScope(req, "admin");
    return { items: await listAudit(db, a.orgId, req.query.limit) };
  });
  r.get("/v1/integrations", { schema: { tags: ["integrations"], summary: "Protocol layer: implemented connectors and documented extension interfaces" } }, async (req) => {
    const a = requireScope(req, "actions:read");
    return { items: integrationCatalog(await listIntegrationConfigs(db, a.orgId), PROTOCOL_CATALOG) };
  });
}
