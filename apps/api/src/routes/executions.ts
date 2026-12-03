import type { FastifyInstance } from "fastify";
import type { ZodTypeProvider } from "fastify-type-provider-zod";
import { z } from "zod";
import { getExecutionResult, getReceipt, listExecutions } from "@iae/database";
import { ExecutionRequestZ, ExecutionStatus } from "@iae/shared-types";
import { verifyReceiptHash } from "@iae/verification-engine";
import type { AppContext } from "../context.js";
import { requireScope } from "../context.js";
import { notFound } from "../errors.js";

export async function executionRoutes(app: FastifyInstance, ctx: AppContext) {
  const r = app.withTypeProvider<ZodTypeProvider>();
  const { db, runtime } = ctx;

  r.post(
    "/v1/executions",
    {
      schema: {
        tags: ["execution"],
        summary: "Universal execution API: resolve → validate → authorise → estimate → route → execute → verify → receipt",
        description: "Pass an Idempotency-Key header (or idempotencyKey in the body) to make retries safe. Irreversible operations require an approved approvalId.",
        body: ExecutionRequestZ,
        headers: z.object({ "idempotency-key": z.string().min(8).max(200).optional() }).passthrough(),
      },
      config: { rateLimit: { max: Number(process.env.EXECUTION_RATE_LIMIT_PER_MINUTE ?? 300), timeWindow: "1 minute" } },
    },
    async (req, reply) => {
      const a = requireScope(req, "actions:execute");
      const hdr = req.headers["idempotency-key"];
      const body = { ...req.body, ...(typeof hdr === "string" && !req.body.idempotencyKey ? { idempotencyKey: hdr } : {}) };
      const result = await runtime.executionService.execute({ orgId: a.orgId, agentId: a.agentId, actor: a.actor, scopes: a.scopes }, body);
      const status = result.execution.status;
      reply.status(status === "APPROVAL_REQUIRED" ? 202 : 200);
      return result;
    },
  );

  r.get(
    "/v1/executions",
    { schema: { tags: ["execution"], summary: "List executions", querystring: z.object({ status: ExecutionStatus.optional(), actionId: z.string().uuid().optional(), source: z.string().optional(), limit: z.coerce.number().int().min(1).max(200).default(50), offset: z.coerce.number().int().min(0).default(0) }) } },
    async (req) => {
      const a = requireScope(req, "actions:read");
      const q = req.query;
      return listExecutions(db, a.orgId, { ...(q.status ? { status: q.status } : {}), ...(q.actionId ? { actionId: q.actionId } : {}), ...(q.source ? { source: q.source } : {}), limit: q.limit, offset: q.offset });
    },
  );

  r.get("/v1/executions/:id", { schema: { tags: ["execution"], summary: "Execution with receipt and output", params: z.object({ id: z.string() }) } }, async (req) => {
    const a = requireScope(req, "actions:read");
    const res = await getExecutionResult(db, a.orgId, req.params.id);
    if (!res) throw notFound("execution");
    return res;
  });

  r.get("/v1/executions/:id/receipt", { schema: { tags: ["execution"], summary: "Structured execution receipt (hash-verifiable)", params: z.object({ id: z.string() }) } }, async (req) => {
    const a = requireScope(req, "actions:read");
    const receipt = await getReceipt(db, a.orgId, req.params.id);
    if (!receipt) throw notFound("receipt");
    return { ...receipt, hashValid: verifyReceiptHash(receipt) };
  });
}
