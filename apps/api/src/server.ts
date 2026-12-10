import os from "node:os";
import { createDb, createRuntime, runMigrations, startJobWorkers } from "@iae/database";
import { buildTestServices } from "@iae/test-services";
import { buildApp } from "./app.js";
import { loadConfig } from "./config.js";
import { searchIndex } from "./search-index.js";
import { queueSkillDiscovery, relieveQueue } from "./skills.js";

const config = loadConfig();
if (config.RUN_MIGRATIONS_ON_START) await runMigrations(config.DATABASE_URL);

// Optional: deterministic test services bound to loopback only (never reachable from outside this instance).
let testServices: { close: () => Promise<unknown> } | null = null;
if (config.EMBED_TEST_SERVICES) {
  const port = config.EMBED_TEST_SERVICES_PORT;
  const ts = buildTestServices({ baseUrl: `http://127.0.0.1:${port}`, sandboxKey: process.env.SANDBOX_API_KEY ?? "sandbox-test-key" });
  await ts.app.listen({ host: "127.0.0.1", port });
  testServices = ts.app;
}

const { db, close } = createDb(config.DATABASE_URL);
const { app, ctx } = await buildApp({ db, config });

// A nearly full Redis makes workers spin on errors; clear an oversized discovery queue before they start.
await relieveQueue(ctx, (msg, extra) => app.log.warn(extra ?? {}, msg)).catch((e: unknown) => app.log.warn({ err: e }, "queue check failed"));

// Optional: in-process worker for single-instance deployments (same code as apps/worker).
let workers: { close: () => Promise<void> } | null = null;
if (config.EMBED_WORKER) {
  const workerId = `${os.hostname()}-api-embedded`;
  workers = await startJobWorkers({
    db,
    runtime: createRuntime({ db, privateHostAllowlist: config.privateHostAllowlist, source: "worker" }),
    redisUrl: config.REDIS_URL,
    config: {
      workerId,
      JOB_LEASE_MS: 60_000,
      privateHostAllowlist: config.privateHostAllowlist,
      GLOBAL_DAILY_BUDGET_USD: config.GLOBAL_DAILY_BUDGET_USD,
      COMPUTE_COST_PER_CALL_USD: 0.0002,
      concurrency: config.WORKER_CONCURRENCY,
      queues: ["discovery", "benchmark"],
      heartbeatMs: 5_000,
    },
    log: (msg, extra) => app.log.info({ worker: workerId, ...extra }, msg),
  });
}

const shutdown = async (signal: string) => {
  app.log.info({ signal }, "shutting down");
  await workers?.close();
  await app.close();
  await testServices?.close();
  await close();
  process.exit(0);
};
process.on("SIGINT", () => void shutdown("SIGINT"));
process.on("SIGTERM", () => void shutdown("SIGTERM"));

await app.listen({ host: config.API_HOST, port: config.API_PORT });

// Start loading the search index for the public library, so the first searches are already answered from memory.
// It waits a minute first, so it never competes with start-up work for memory.
setTimeout(() => {
  void db.query.organizations
    .findFirst({ where: (o, { eq }) => eq(o.slug, process.env.SKILLS_ORG_SLUG ?? "acme-labs") })
    .then((org) => org && searchIndex(db, org.id, (msg, extra) => app.log.info(extra ?? {}, msg)))
    .catch(() => undefined);
}, 60_000).unref();

// Verify and publish newly learned sites from the skill library (no-op when all are published).
if (process.env.SKILLS_AUTODISCOVER !== "false") {
  queueSkillDiscovery(ctx, (msg, extra) => app.log.info(extra ?? {}, msg)).catch((e: unknown) => app.log.warn({ err: e }, "skill discovery not queued"));
}
