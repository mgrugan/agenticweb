import { createDb, createRuntime, startJobWorkers } from "@iae/database";
import { PlaywrightBrowserFactory, type BrowserSessionFactory } from "@iae/integrations";
import { loadWorkerConfig } from "./config.js";

/**
 * Stateless worker process. Scale horizontally (docker compose --scale worker=N); concurrency per process
 * via WORKER_CONCURRENCY. All state lives in Postgres (jobs, leases, results) and Redis (queue).
 */
const config = loadWorkerConfig();
const log = (msg: string, extra: Record<string, unknown> = {}) => console.log(JSON.stringify({ time: new Date().toISOString(), worker: config.workerId, msg, ...extra }));
const { db, close } = createDb(config.DATABASE_URL, config.WORKER_CONCURRENCY + 4);
const runtime = createRuntime({ db, privateHostAllowlist: config.privateHostAllowlist, source: "worker" });
const browserFactory: BrowserSessionFactory | undefined = config.ENABLE_BROWSER ? new PlaywrightBrowserFactory() : undefined;

const workers = await startJobWorkers({
  db,
  runtime,
  redisUrl: config.REDIS_URL,
  config: { ...config, concurrency: config.WORKER_CONCURRENCY, heartbeatMs: config.HEARTBEAT_MS },
  ...(browserFactory ? { browserFactory } : {}),
  log,
});
log("worker started", { concurrency: config.WORKER_CONCURRENCY, queues: config.queues });

const shutdown = async (signal: string) => {
  log("draining", { signal });
  await workers.close();
  await browserFactory?.close();
  await close();
  process.exit(0);
};
process.on("SIGINT", () => void shutdown("SIGINT"));
process.on("SIGTERM", () => void shutdown("SIGTERM"));
