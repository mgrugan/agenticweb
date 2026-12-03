import type { FastifyInstance } from "fastify";
import type { ZodTypeProvider } from "fastify-type-provider-zod";
import { z } from "zod";
import { and, eq } from "drizzle-orm";
import { activateWorkflowVersion, getWorkflow, schema } from "@iae/database";
import { hashWorkflow, validateWorkflow, type ConnectorCatalog } from "@iae/workflow-compiler";
import type { AppContext } from "../context.js";
import { requireScope } from "../context.js";
import { ApiError, notFound } from "../errors.js";

export async function workflowRoutes(app: FastifyInstance, ctx: AppContext) {
  const r = app.withTypeProvider<ZodTypeProvider>();
  const { db, runtime } = ctx;

  async function loadRow(orgId: string, id: string) {
    if (!/^[0-9a-f-]{36}$/i.test(id)) return null;
    return (await db.query.workflowVersions.findFirst({ where: (w, { and, eq }) => and(eq(w.orgId, orgId), eq(w.id, id)) })) ?? null;
  }

  /** Best-effort catalog from the service's live spec, so validation also checks operations and arguments. */
  async function catalogFor(orgId: string, actionId: string): Promise<{ catalog?: ConnectorCatalog; warning?: string }> {
    const action = await db.query.actions.findFirst({ where: (a, { eq }) => eq(a.id, actionId) });
    if (!action) return {};
    const svc = await db.query.services.findFirst({ where: (s, { eq }) => eq(s.id, action.serviceId) });
    if (!svc) return {};
    try {
      const conn = await runtime.connectorCache.get(orgId, { id: svc.id, slug: svc.slug, baseUrl: svc.baseUrl, specUrl: svc.specUrl, allowedDomains: svc.allowedDomains }, []);
      const ops = await conn.listOperations();
      return {
        catalog: {
          [svc.slug]: {
            operations: Object.fromEntries(ops.map((o) => [o.operationId, { sideEffect: o.sideEffect, parameters: o.parameters.map((p) => ({ name: p.name, required: p.required })) }])),
            browser: { approvedSelectors: svc.approvedSelectors },
          },
        },
      };
    } catch (e) {
      return { warning: `service spec unavailable, validated structure only: ${(e as Error).message}` };
    }
  }

  r.get("/v1/workflows/:id", { schema: { tags: ["workflows"], summary: "Immutable workflow version", params: z.object({ id: z.string() }) } }, async (req) => {
    const a = requireScope(req, "actions:read");
    const wf = await getWorkflow(db, a.orgId, req.params.id);
    if (!wf) throw notFound("workflow version");
    return wf;
  });

  r.post(
    "/v1/workflows/:id/validate",
    {
      schema: {
        tags: ["workflows"],
        summary: "Validate a workflow (stored version, or a proposed definition) against the DSL and the live service spec",
        params: z.object({ id: z.string() }),
        body: z.object({ definition: z.unknown().optional() }).strict().default({}),
      },
    },
    async (req) => {
      const a = requireScope(req, "actions:read");
      const row = await loadRow(a.orgId, req.params.id);
      if (!row) throw notFound("workflow version");
      const def = req.body.definition ?? row.definition;
      const { catalog, warning } = await catalogFor(a.orgId, row.actionId);
      const res = validateWorkflow(def, catalog ? { catalog } : {});
      const issues = [...res.issues, ...(warning ? [{ severity: "warning" as const, path: "$", message: warning }] : [])];
      return { ok: res.ok, issues, effectiveSideEffect: res.effectiveSideEffect, hasVerification: res.hasVerification, usesBrowser: res.usesBrowser, hash: res.workflow ? hashWorkflow(res.workflow) : null };
    },
  );

  r.post(
    "/v1/workflows/:id/activate",
    { schema: { tags: ["workflows"], summary: "Activate (or roll back to) this immutable workflow version (admin / workflows:write)", params: z.object({ id: z.string() }) } },
    async (req) => {
      const a = requireScope(req, "workflows:write");
      const row = await loadRow(a.orgId, req.params.id);
      if (!row) throw notFound("workflow version");
      if (row.status === "rejected") throw new ApiError(409, "REJECTED_VERSION", "rejected versions cannot be activated");
      const v = validateWorkflow(row.definition);
      if (!v.ok) throw new ApiError(422, "INVALID_WORKFLOW", "stored workflow no longer validates", v.issues);
      await activateWorkflowVersion(db, a.orgId, row.id, a.actor, { via: "manual_activate" });
      // Any pending publish approval for this version is resolved by the manual activation.
      await db
        .update(schema.approvals)
        .set({ status: "approved", decidedBy: a.actor, decidedAt: new Date() })
        .where(and(eq(schema.approvals.orgId, a.orgId), eq(schema.approvals.subjectId, row.id), eq(schema.approvals.status, "pending")));
      return (await getWorkflow(db, a.orgId, row.id))!;
    },
  );
}
