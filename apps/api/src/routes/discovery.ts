import type { FastifyInstance } from "fastify";
import type { ZodTypeProvider } from "fastify-type-provider-zod";
import { z } from "zod";
import { findService, schema } from "@iae/database";
import { flattenSteps, hashWorkflow, inputSchemaFromSpecs, validateWorkflow } from "@iae/workflow-compiler";
import type { EvidenceType } from "@iae/shared-types";
import { DiscoveryJobRequestZ, QUEUES, type DiscoveryJobPayload } from "@iae/shared-types";
import type { AppContext } from "../context.js";
import { requireScope } from "../context.js";
import { ApiError, notFound } from "../errors.js";

export async function discoveryRoutes(app: FastifyInstance, ctx: AppContext) {
  const r = app.withTypeProvider<ZodTypeProvider>();
  const { db, runtime } = ctx;
  const store = runtime.discoveryStore;

  r.post(
    "/v1/discovery/jobs",
    { schema: { tags: ["discovery"], summary: "Submit a discovery job (runs on distributed workers)", body: DiscoveryJobRequestZ } },
    async (req, reply) => {
      const a = requireScope(req, "discovery:write");
      const body = req.body;
      const svc = await findService(db, a.orgId, body.serviceId);
      if (!svc) throw notFound("service");
      if (!svc.authorized) throw new ApiError(403, "SERVICE_NOT_AUTHORIZED", `service ${svc.slug} has not been explicitly authorised for discovery`);
      if (body.modelProvider === "anthropic" && !process.env.ANTHROPIC_API_KEY && !process.env.ANTHROPIC_AUTH_TOKEN) {
        throw new ApiError(400, "PROVIDER_NOT_CONFIGURED", "the anthropic provider is not configured on this deployment (ANTHROPIC_API_KEY missing)");
      }
      if (body.reason === "repair" && body.repairOfActionId) {
        const act = await db.query.actions.findFirst({ where: (t, { and, eq }) => and(eq(t.orgId, a.orgId), eq(t.id, body.repairOfActionId!)) });
        if (!act) throw notFound("action to repair");
      }
      const config = { ...body, serviceId: svc.id };
      const provenance = body.modelProvider === "anthropic" ? "live" : "deterministic";
      const jobId = await store.createJob(a.orgId, svc.id, config, body.modelProvider, provenance);
      const payload: DiscoveryJobPayload = { jobId, orgId: a.orgId };
      await ctx.queues.discovery.add(QUEUES.discovery, payload, { jobId, attempts: 3, backoff: { type: "exponential", delay: 2000 }, removeOnComplete: 500, removeOnFail: 500, priority: body.reason === "priority" ? 1 : 5 });
      await runtime.executionStore.audit(a.orgId, a.actor, "discovery.submit", svc.slug, "queued", { jobId, provider: body.modelProvider, mode: body.mode });
      reply.status(201);
      return (await store.getJob(a.orgId, jobId))!;
    },
  );

  r.get("/v1/discovery/jobs", { schema: { tags: ["discovery"], summary: "List discovery jobs", querystring: z.object({ limit: z.coerce.number().int().min(1).max(200).default(50) }) } }, async (req) => {
    const a = requireScope(req, "discovery:read");
    return { items: await store.listJobs(a.orgId, req.query.limit) };
  });

  r.get("/v1/discovery/jobs/:id", { schema: { tags: ["discovery"], summary: "Discovery job with candidates and live progress", params: z.object({ id: z.string().uuid() }) } }, async (req) => {
    const a = requireScope(req, "discovery:read");
    const job = await store.getJob(a.orgId, req.params.id);
    if (!job) throw notFound("discovery job");
    return job;
  });

  r.post("/v1/discovery/jobs/:id/cancel", { schema: { tags: ["discovery"], summary: "Request cancellation (workers stop at the next checkpoint)", params: z.object({ id: z.string().uuid() }) } }, async (req) => {
    const a = requireScope(req, "discovery:write");
    const ok = await store.requestCancel(a.orgId, req.params.id);
    if (!ok) {
      const job = await store.getJob(a.orgId, req.params.id, false);
      if (!job) throw notFound("discovery job");
      throw new ApiError(409, "NOT_CANCELLABLE", `job is already ${job.status}`);
    }
    // Remove it from the queue if no worker picked it up yet; running jobs observe the flag.
    const qj = await ctx.queues.discovery.getJob(req.params.id);
    if (qj && (await qj.isWaiting().catch(() => false))) await qj.remove().catch(() => undefined);
    await runtime.executionStore.audit(a.orgId, a.actor, "discovery.cancel", req.params.id, "requested");
    return (await store.getJob(a.orgId, req.params.id))!;
  });

  r.post(
    "/v1/discovery/candidates/:id/publish",
    {
      schema: {
        tags: ["discovery"],
        summary: "Human-reviewed publish of a candidate that discovery could not execute (irreversible operations)",
        description:
          "Irreversible operations are never executed autonomously, so they have no validation runs. A reviewer may publish the compiled workflow; it gets no reliability credit, and production executions still require a per-execution human approval.",
        params: z.object({ id: z.string().uuid() }),
      },
    },
    async (req) => {
      const a = requireScope(req, "admin");
      const cand = await db.query.discoveryCandidates.findFirst({ where: (c, { and, eq }) => and(eq(c.orgId, a.orgId), eq(c.id, req.params.id)) });
      if (!cand) throw notFound("candidate");
      if (cand.status !== "awaiting_approval") throw new ApiError(409, "NOT_AWAITING_APPROVAL", `candidate is ${cand.status}`);
      const v = validateWorkflow(cand.workflow);
      if (!v.ok || !v.workflow) throw new ApiError(422, "INVALID_WORKFLOW", "candidate workflow does not validate", v.issues);
      const job = await db.query.discoveryJobs.findFirst({ where: (j, { eq }) => eq(j.id, cand.jobId) });
      const svc = job ? await db.query.services.findFirst({ where: (s, { eq }) => eq(s.id, job.serviceId) }) : null;
      if (!job || !svc) throw notFound("discovery job");
      const verify = flattenSteps(v.workflow.steps).find((s) => s.stepType === "verify_outcome")?.definition as { method?: EvidenceType } | undefined;
      const res = await store.publish({
        orgId: a.orgId,
        jobId: job.id,
        candidateId: cand.id,
        serviceId: svc.id,
        actionKey: cand.actionKey,
        name: cand.name,
        category: svc.category,
        description: cand.description,
        inputSchema: inputSchemaFromSpecs(v.workflow.inputs),
        outputSchema: v.workflow.outputSchema ?? null,
        sideEffect: cand.sideEffect as never,
        executionMethod: v.usesBrowser ? "browser_workflow" : "cached_workflow",
        verificationMethod: verify?.method ?? "provider_response",
        workflow: v.workflow,
        hash: hashWorkflow(v.workflow),
        validationRuns: [],
        discoveryCostUsd: 0,
        provenance: job.provenance as never,
        forceApproval: false,
      });
      await store.markCandidatePublished(cand.id, res);
      await db.insert(schema.auditLogs).values({ orgId: a.orgId, actor: a.actor, action: "candidate.reviewed_publish", resource: cand.actionKey, outcome: res.status, details: { candidateId: cand.id, workflowId: res.workflowId, version: res.version, validationRuns: 0 } });
      return res;
    },
  );
}
