import { Worker, type Job } from "bullmq";
import { Redis } from "ioredis";
import { createDb, createRuntime, heartbeatWorker } from "@iae/database";
import { PlaywrightBrowserFactory, type BrowserSessionFactory } from "@iae/integrations";
import { QUEUES, type BenchmarkJobPayload, type DiscoveryJobPayload } from "@iae/shared-types";
import { loadWorkerConfig } from "./config.js";
import { processDiscoveryJob } from "./discovery.js";
import { runBenchmark } from "./benchmark/run.js";

/**
 * Stateless worker process. Scale horizontally (docker compose --scale worker=N); concurrency per process
 * via WORKER_CONCURRENCY. All state lives in Postgres (jobs, leases, results) and Redis (queue).
 */
const config = loadWorkerConfig();
const log = (msg: string, extra: Record<string, unknown> = {}) => console.log(JSON.stringify({ time: new Date().toISOString(), worker: config.workerId, msg, ...extra }));
const { db, close } = createDb(config.DATABASE_URL, config.WORKER_CONCURRENCY + 4);
const runtime = createRuntime({ db, privateHostAllowlist: config.privateHostAllowlist, source: "worker" });
const browserFactory: BrowserSessionFactory | undefined = config.ENABLE_BROWSER ? new PlaywrightBrowserFactory() : undefined;
const connection = new Redis(config.REDIS_URL, { maxRetriesPerRequest: null });

const stats = { active: 0, processed: 0, failed: 0 };
let status: "idle" | "busy" | "draining" | "offline" = "idle";
const beat = async () => {
  if (status !== "draining" && status !== "offline") status = stats.active > 0 ? "busy" : "idle";
  await heartbeatWorker(db, { id: config.workerId, hostname: config.hostname, status, concurrency: config.WORKER_CONCURRENCY, activeJobs: stats.active, processedJobs: stats.processed, failedJobs: stats.failed, meta: { queues: config.queues, browser: !!browserFactory } }).catch((e) => log("heartbeat failed", { error: String(e) }));
};

function track<T>(fn: (job: Job) => Promise<T>) {
  return async (job: Job) => {
    stats.active++;
    void beat();
    try {
      const r = await fn(job);
      stats.processed++;
      return r;
    } catch (e) {
      stats.failed++;
      log("job failed", { queue: job.queueName, id: job.id, error: (e as Error).message });
      throw e;
    } finally {
      stats.active--;
      void beat();
    }
  };
}

const workers: Worker[] = [];
if (config.queues.includes("discovery")) {
  workers.push(
    new Worker<DiscoveryJobPayload>(
      QUEUES.discovery,
      track(async (job) => {
        const out = await processDiscoveryJob(job.data as DiscoveryJobPayload, { runtime, config, ...(browserFactory ? { browserFactory } : {}), log });
        log("discovery job finished", { jobId: (job.data as DiscoveryJobPayload).jobId, ...out });
        return out;
      }),
      { connection, concurrency: config.WORKER_CONCURRENCY },
    ),
  );
}
if (config.queues.includes("benchmark")) {
  workers.push(
    new Worker<BenchmarkJobPayload>(
      QUEUES.benchmark,
      track(async (job) => {
        const p = job.data as BenchmarkJobPayload;
        const res = await runBenchmark({ db, orgId: p.orgId, tasks: p.tasks, provider: p.provider, privateHostAllowlist: config.privateHostAllowlist });
        log("benchmark finished", { id: res.id, skipped: res.skipped.length });
        return { id: res.id };
      }),
      { connection, concurrency: 1 },
    ),
  );
}

await beat();
const hb = setInterval(() => void beat(), config.HEARTBEAT_MS);
log("worker started", { concurrency: config.WORKER_CONCURRENCY, queues: config.queues });

const shutdown = async (signal: string) => {
  log("draining", { signal });
  status = "draining";
  await beat();
  // Let in-flight jobs finish; leases on anything interrupted expire and another worker resumes it.
  await Promise.allSettled(workers.map((w) => w.close()));
  clearInterval(hb);
  status = "offline";
  await beat();
  await browserFactory?.close();
  connection.disconnect();
  await close();
  process.exit(0);
};
process.on("SIGINT", () => void shutdown("SIGINT"));
process.on("SIGTERM", () => void shutdown("SIGTERM"));
