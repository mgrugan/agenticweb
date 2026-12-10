import type { FastifyInstance } from "fastify";
import type { ZodTypeProvider } from "fastify-type-provider-zod";
import { z } from "zod";
import { getExecutionResult, getReceipt, listExecutions } from "@iae/database";
import { AskRequestZ, ExecutionRequestZ, ExecutionStatus } from "@iae/shared-types";
import { verifyReceiptHash } from "@iae/verification-engine";
import type { AppContext } from "../context.js";
import { ownerScope, requireScope } from "../context.js";
import { ApiError, notFound } from "../errors.js";
import { ask, executeWithRecent } from "../ask.js";

export async function executionRoutes(app: FastifyInstance, ctx: AppContext) {
  const r = app.withTypeProvider<ZodTypeProvider>();
  const { db } = ctx;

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
      if (!a.scopes.includes("admin") && (await overDailyQuota(ctx, a.keyId))) {
        throw new ApiError(429, "DAILY_QUOTA", "this key has reached its daily execution limit; it resets at 00:00 UTC");
      }
      const hdr = req.headers["idempotency-key"];
      const body = { ...req.body, ...(typeof hdr === "string" && !req.body.idempotencyKey ? { idempotencyKey: hdr } : {}) };
      const result = await executeWithRecent(ctx, { orgId: a.orgId, agentId: a.agentId, actor: a.actor, scopes: a.scopes }, body, (msg, extra) => app.log.info(extra ?? {}, msg));
      const status = result.execution.status;
      reply.status(status === "APPROVAL_REQUIRED" ? 202 : 200);
      return result;
    },
  );

  r.post(
    "/v1/ask",
    {
      schema: {
        tags: ["execution"],
        summary: "One call for a whole question: find an action for each part and run them together",
        description: "Splits the question into its parts, finds a read-only action for each from the in-memory index, and runs those that need no input at the same time. No model is used. Parts that need inputs return the matching actions instead.",
        body: AskRequestZ,
      },
      config: { rateLimit: { max: Number(process.env.ASK_RATE_LIMIT_PER_MINUTE ?? 120), timeWindow: "1 minute" } },
    },
    async (req) => {
      const a = req.body.run ? requireScope(req, "actions:execute") : requireScope(req, "actions:read");
      if (req.body.run && !a.scopes.includes("admin") && (await overDailyQuota(ctx, a.keyId))) {
        throw new ApiError(429, "DAILY_QUOTA", "this key has reached its daily execution limit; it resets at 00:00 UTC");
      }
      return ask(ctx, { orgId: a.orgId, agentId: a.agentId, actor: a.actor, scopes: a.scopes }, req.body, (msg, extra) => app.log.info(extra ?? {}, msg));
    },
  );

  r.get(
    "/v1/executions",
    { schema: { tags: ["execution"], summary: "List executions", querystring: z.object({ status: ExecutionStatus.optional(), actionId: z.string().uuid().optional(), source: z.string().optional(), limit: z.coerce.number().int().min(1).max(200).default(50), offset: z.coerce.number().int().min(0).default(0) }) } },
    async (req) => {
      const a = requireScope(req, "actions:read");
      const q = req.query;
      return listExecutions(db, a.orgId, { ...(q.status ? { status: q.status } : {}), ...(q.actionId ? { actionId: q.actionId } : {}), ...(q.source ? { source: q.source } : {}), ...(ownerScope(a) !== undefined ? { agentId: ownerScope(a)! } : {}), limit: q.limit, offset: q.offset });
    },
  );

  r.get("/v1/executions/:id", { schema: { tags: ["execution"], summary: "Execution with receipt and output", params: z.object({ id: z.string() }) } }, async (req) => {
    const a = requireScope(req, "actions:read");
    const res = await getExecutionResult(db, a.orgId, req.params.id, ownerScope(a));
    if (!res) throw notFound("execution");
    return res;
  });

  r.get("/v1/executions/:id/receipt", { schema: { tags: ["execution"], summary: "Structured execution receipt (hash-verifiable)", params: z.object({ id: z.string() }) } }, async (req) => {
    const a = requireScope(req, "actions:read");
    const receipt = await getReceipt(db, a.orgId, req.params.id, ownerScope(a));
    if (!receipt) throw notFound("receipt");
    return { ...receipt, hashValid: verifyReceiptHash(receipt) };
  });
}

/** Per-key daily cap on executions for non-admin keys, so one public key cannot grow the database without bound. */
const DAILY_QUOTA = Number(process.env.EXECUTION_DAILY_QUOTA_PER_KEY ?? 5000);
async function overDailyQuota(ctx: AppContext, keyId: string): Promise<boolean> {
  const day = new Date().toISOString().slice(0, 10);
  const k = `quota:exec:${keyId}:${day}`;
  try {
    const n = await ctx.redis.incr(k);
    if (n === 1) await ctx.redis.expire(k, 26 * 3600);
    return n > DAILY_QUOTA;
  } catch {
    return false; // Redis down: the per-minute rate limit still applies.
  }
}
