import { searchIndexStatus } from "../search-index.js";
import type { FastifyInstance } from "fastify";
import type { ZodTypeProvider } from "fastify-type-provider-zod";
import { z } from "zod";
import { sql } from "drizzle-orm";
import { computeDbStatus, getAnalytics, listBenchmarks } from "@iae/database";
import { QUEUES, type BenchmarkJobPayload, type ComputeStatusDTO } from "@iae/shared-types";
import type { AppContext } from "../context.js";
import { requireScope } from "../context.js";
import { ApiError } from "../errors.js";

export async function systemRoutes(app: FastifyInstance, ctx: AppContext) {
  const r = app.withTypeProvider<ZodTypeProvider>();
  const { db, config } = ctx;

  r.get("/v1/analytics", { schema: { tags: ["analytics"], summary: "Metrics computed from stored records only", querystring: z.object({ includeSeeded: z.enum(["true", "false"]).default("true") }) } }, async (req) => {
    const a = requireScope(req, "analytics:read");
    return getAnalytics(db, a.orgId, { includeSeeded: req.query.includeSeeded === "true" });
  });

  r.get("/v1/compute/status", { schema: { tags: ["compute"], summary: "Workers, queues, budgets, token usage and throughput" } }, async (req): Promise<ComputeStatusDTO> => {
    const a = requireScope(req, "analytics:read", "discovery:read");
    const dbs = await computeDbStatus(db, a.orgId);
    let redisConnected = true;
    const queues: ComputeStatusDTO["queues"] = {};
    for (const [name, q] of Object.entries(ctx.queues)) {
      try {
        const c = await q.getJobCounts("waiting", "active", "delayed", "failed", "completed", "prioritized");
        queues[name] = { waiting: (c.waiting ?? 0) + (c.prioritized ?? 0), active: c.active ?? 0, delayed: c.delayed ?? 0, failed: c.failed ?? 0, completed: c.completed ?? 0 };
      } catch {
        redisConnected = false;
      }
    }
    const healthy = dbs.workers.filter((w) => w.healthy);
    return {
      generatedAt: new Date().toISOString(),
      workers: dbs.workers,
      activeWorkers: healthy.length,
      availableSlots: healthy.reduce((s, w) => s + Math.max(0, w.concurrency - w.activeJobs), 0),
      queues,
      redisConnected,
      budgets: { globalDailyUsd: config.GLOBAL_DAILY_BUDGET_USD, spentTodayUsd: dbs.spentTodayUsd, perJobDefaultUsd: 1 },
      tokens: dbs.tokens,
      inferenceSpendUsd: dbs.inferenceSpendUsd,
      throughput: dbs.throughput,
    };
  });

  r.get("/v1/benchmarks", { schema: { tags: ["analytics"], summary: "Benchmark runs: raw AI-assisted vs cached workflow vs direct API" } }, async (req) => {
    const a = requireScope(req, "analytics:read");
    return { items: await listBenchmarks(db, a.orgId) };
  });

  r.post(
    "/v1/benchmarks/run",
    { schema: { tags: ["analytics"], summary: "Queue a benchmark run on the workers", body: z.object({ tasks: z.number().int().min(1).max(500).default(20), provider: z.enum(["deterministic", "anthropic"]).default("deterministic") }).strict().default({}) } },
    async (req, reply) => {
      const a = requireScope(req, "admin");
      if (req.body.provider === "anthropic" && !process.env.ANTHROPIC_API_KEY) throw new ApiError(400, "PROVIDER_NOT_CONFIGURED", "ANTHROPIC_API_KEY is not configured");
      // Live-model benchmarks cost real money per task; keep any single run small.
      if (req.body.provider === "anthropic" && req.body.tasks > 50) throw new ApiError(400, "TOO_MANY_TASKS", "live-model benchmark runs are limited to 50 tasks");
      const payload: BenchmarkJobPayload = { orgId: a.orgId, tasks: req.body.tasks, provider: req.body.provider };
      const job = await ctx.queues.benchmark.add(QUEUES.benchmark, payload, { attempts: 1, removeOnComplete: 100, removeOnFail: 100 });
      reply.status(202);
      return { jobId: job.id };
    },
  );

  /* demo controls: only enabled with ENABLE_DEMO_ENDPOINTS=true (never in production) */
  r.post(
    "/v1/demo/service-change",
    { schema: { tags: ["demo"], summary: "Simulate the demo-commerce API changing (v1 ⇄ v2) to exercise self-repair", body: z.object({ version: z.union([z.literal(1), z.literal(2)]) }).strict() } },
    async (req) => {
      const a = requireScope(req, "admin");
      if (!config.ENABLE_DEMO_ENDPOINTS) throw new ApiError(404, "DEMO_DISABLED", "demo endpoints are disabled (set ENABLE_DEMO_ENDPOINTS=true)");
      const res = await fetch(`${config.TEST_SERVICES_URL}/_admin/commerce/version`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ version: req.body.version }) });
      if (!res.ok) throw new ApiError(502, "TEST_SERVICES_UNAVAILABLE", `test services responded ${res.status}`);
      const svc = await db.query.services.findFirst({ where: (s, { and, eq }) => and(eq(s.orgId, a.orgId), eq(s.slug, "demo-commerce")) });
      if (svc) ctx.runtime.connectorCache.invalidate(a.orgId);
      await ctx.runtime.executionStore.audit(a.orgId, a.actor, "demo.service_change", "demo-commerce", `v${req.body.version}`);
      return { ok: true, version: req.body.version };
    },
  );

  const health = async () => {
    let dbOk = false;
    let redisOk = false;
    try {
      await db.execute(sql`select 1`);
      dbOk = true;
    } catch {
      /* reported */
    }
    try {
      redisOk = (await ctx.redis.ping()) === "PONG";
    } catch {
      /* reported */
    }
    return { ok: dbOk && redisOk, db: dbOk, redis: redisOk };
  };
  r.get("/health", { schema: { tags: ["system"], summary: "Liveness + dependency status" } }, async () => ({ ...(await health()), service: "iae-api", time: new Date().toISOString(), search: searchIndexStatus() }));
  r.get("/health/ready", { schema: { tags: ["system"], summary: "Readiness (503 until DB and Redis are reachable)" } }, async (_req, reply) => {
    const h = await health();
    reply.status(h.ok ? 200 : 503);
    return h;
  });
}
