import { createHash } from "node:crypto";
import Fastify, { type FastifyInstance } from "fastify";
import cors from "@fastify/cors";
import rateLimit from "@fastify/rate-limit";
import swagger from "@fastify/swagger";
import swaggerUi from "@fastify/swagger-ui";
import { jsonSchemaTransform, serializerCompiler, validatorCompiler } from "fastify-type-provider-zod";
import { Queue } from "bullmq";
import { Redis } from "ioredis";
import { ApiError } from "./errors.js";
import { DOCS_THEME, DOCS_UI_CONFIG } from "./docs-theme.js";
import { abuseGuard, clientIpOf } from "./abuse.js";
import { createRuntime, type Database } from "@iae/database";
import { QUEUES } from "@iae/shared-types";
import type { ApiConfig } from "./config.js";
import { authHook, type AppContext } from "./context.js";
import { mcpRoutes } from "./routes/mcp.js";
import { registerErrorHandler } from "./errors.js";
import { QueueRepairScheduler } from "./repair.js";
import { adminRoutes } from "./routes/admin.js";
import { discoveryRoutes } from "./routes/discovery.js";
import { executionRoutes } from "./routes/executions.js";
import { registryRoutes } from "./routes/registry.js";
import { systemRoutes } from "./routes/system.js";
import { workflowRoutes } from "./routes/workflows.js";

export interface BuildOptions {
  db: Database;
  config: ApiConfig;
  logger?: boolean | object;
  /** Injected for tests; otherwise created from REDIS_URL. */
  redis?: Redis;
}

const PUBLIC_PATHS = new Set(["/health", "/health/ready", "/openapi.json"]);

export async function buildApp(opts: BuildOptions): Promise<{ app: FastifyInstance; ctx: AppContext }> {
  const { db, config } = opts;
  const redis = opts.redis ?? new Redis(config.REDIS_URL, { maxRetriesPerRequest: null, lazyConnect: false });
  const connection = redis;
  const queues = {
    discovery: new Queue(QUEUES.discovery, { connection }),
    benchmark: new Queue(QUEUES.benchmark, { connection }),
  };
  // Repair scheduling needs the discovery store, which the runtime creates; wire it after creation.
  let repair: QueueRepairScheduler | null = null;
  const runtime = createRuntime({
    db,
    privateHostAllowlist: config.privateHostAllowlist,
    executionProvider: config.EXECUTION_PROVIDER,
    ...(config.EXECUTION_MODEL ? { executionModel: config.EXECUTION_MODEL } : {}),
    repair: { scheduleRepair: (orgId, actionId, reason) => (repair ? repair.scheduleRepair(orgId, actionId, reason) : Promise.resolve()) },
    source: "api",
  });
  repair = new QueueRepairScheduler(db, runtime.discoveryStore, queues.discovery);
  const ctx: AppContext = { db, runtime, config, queues, redis };

  const app = Fastify({
    logger: opts.logger ?? { level: process.env.LOG_LEVEL ?? "info", redact: ["req.headers.authorization", "req.headers[\"x-api-key\"]"] },
    bodyLimit: 1_000_000,
    // Exactly one proxy (Render's edge) sits in front: req.ip is the address it saw, never a caller-supplied header.
    trustProxy: (_address: string, hop: number) => hop === 0,
  });
  app.setValidatorCompiler(validatorCompiler);
  app.setSerializerCompiler(serializerCompiler);
  registerErrorHandler(app);

  await app.register(cors, { origin: config.corsOrigins, credentials: false, allowedHeaders: ["authorization", "content-type", "idempotency-key", "x-api-key"] });
  await app.register(rateLimit, {
    max: config.RATE_LIMIT_PER_MINUTE,
    timeWindow: "1 minute",
    keyGenerator: rateLimitKey,
    redis,
    skipOnError: true,
    errorResponseBuilder: (_req, c) => ({ statusCode: 429, error: { code: "RATE_LIMITED", message: `rate limit exceeded, retry in ${Math.ceil(c.ttl / 1000)}s` } }),
  });
  await app.register(swagger, {
    openapi: {
      openapi: "3.1.0",
      info: { title: "Internet Action Engine API", version: "0.1.0", description: "Discover, verify, compile and execute internet actions for AI agents. Authenticate with `Authorization: Bearer iae_...`." },
      components: { securitySchemes: { apiKey: { type: "http", scheme: "bearer" } } },
      security: [{ apiKey: [] }],
    },
    transform: jsonSchemaTransform,
  });
  await app.register(swaggerUi, { routePrefix: "/docs", theme: DOCS_THEME, uiConfig: DOCS_UI_CONFIG });
  app.get("/openapi.json", { schema: { hide: true } }, async () => app.swagger());

  app.decorateRequest("auth", null);
  const auth = authHook(db);
  const guard = abuseGuard(redis, {
    perIpPerMinute: config.RATE_LIMIT_PER_IP_PER_MINUTE,
    keyDaily: config.KEY_DAILY_LIMIT,
    failuresBeforeLockout: config.AUTH_FAILURES_BEFORE_LOCKOUT,
    lockoutMinutes: config.AUTH_LOCKOUT_MINUTES,
  });
  app.addHook("onSend", async (_req, reply) => {
    reply.header("x-content-type-options", "nosniff");
    reply.header("x-frame-options", "DENY");
    reply.header("strict-transport-security", "max-age=31536000; includeSubDomains");
    reply.header("referrer-policy", "no-referrer");
  });
  app.addHook("onRequest", async (req, reply) => {
    const path = req.url.split("?")[0]!;
    if (PUBLIC_PATHS.has(path) || path.startsWith("/docs") || req.method === "OPTIONS") return;
    await guard.before(req, reply);
    try {
      await auth(req, reply);
    } catch (err) {
      if (err instanceof ApiError && err.statusCode === 401) await guard.failed(req);
      throw err;
    }
    await guard.authed(req, reply);
  });

  for (const routes of [registryRoutes, discoveryRoutes, executionRoutes, workflowRoutes, adminRoutes, systemRoutes, mcpRoutes]) {
    await app.register(async (scope) => routes(scope, ctx));
  }

  app.addHook("onClose", async () => {
    await Promise.allSettled([queues.discovery.close(), queues.benchmark.close()]);
    if (!opts.redis) redis.disconnect();
  });
  return { app, ctx };
}

/**
 * Rate-limit bucket: a hash of the whole presented key when there is one, otherwise the client IP.
 * The IP comes from clientIpOf: the signed header from this deployment's web server, else the address Render's edge saw
 * (never cf-connecting-ip or X-Forwarded-For as sent by the caller, which anyone calling the API directly could forge).
 */
export function rateLimitKey(req: { headers: Record<string, string | string[] | undefined>; ip: string }): string {
  const auth = req.headers.authorization ?? req.headers["x-api-key"];
  const key = Array.isArray(auth) ? auth[0] : auth;
  if (key) return `k:${createHash("sha256").update(key).digest("hex").slice(0, 32)}`;
  return `ip:${clientIpOf(req)}`;
}
