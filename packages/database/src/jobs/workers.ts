import os from "node:os";
import { Worker, type Job } from "bullmq";
import { Redis } from "ioredis";
import type { BrowserSessionFactory } from "@iae/integrations";
import { QUEUES, type BenchmarkJobPayload, type DiscoveryJobPayload } from "@iae/shared-types";
import type { Database } from "../client.js";
import { heartbeatWorker } from "../queries/analytics.js";
import type { Runtime } from "../runtime.js";
import { runBenchmark } from "./benchmark.js";
import { processDiscoveryJob, type JobWorkerConfig } from "./discovery.js";

export interface JobWorkersOptions {
  db: Database;
  runtime: Runtime;
  redisUrl: string;
  config: JobWorkerConfig & { concurrency: number; queues: string[]; heartbeatMs: number; hostname?: string };
  browserFactory?: BrowserSessionFactory;
  log?: (msg: string, extra?: Record<string, unknown>) => void;
}

/**
 * Start BullMQ consumers for the discovery and benchmark queues plus a heartbeat.
 * Used by the standalone worker process and, in single-instance deployments, inside the API process.
 */
export async function startJobWorkers(opts: JobWorkersOptions) {
  const { db, runtime, config } = opts;
  const log = opts.log ?? (() => undefined);
  const connection = new Redis(opts.redisUrl, { maxRetriesPerRequest: null });
  const stats = { active: 0, processed: 0, failed: 0 };
  let status: "idle" | "busy" | "draining" | "offline" = "idle";
  const beat = async () => {
    if (status !== "draining" && status !== "offline") status = stats.active > 0 ? "busy" : "idle";
    await heartbeatWorker(db, {
      id: config.workerId,
      hostname: config.hostname ?? os.hostname(),
      status,
      concurrency: config.concurrency,
      activeJobs: stats.active,
      processedJobs: stats.processed,
      failedJobs: stats.failed,
      meta: { queues: config.queues, browser: !!opts.browserFactory },
    }).catch((e) => log("heartbeat failed", { error: String(e) }));
  };
  const track =
    <T>(fn: (job: Job) => Promise<T>) =>
    async (job: Job) => {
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

  const workers: Worker[] = [];
  if (config.queues.includes("discovery")) {
    workers.push(
      new Worker<DiscoveryJobPayload>(
        QUEUES.discovery,
        track(async (job) => {
          const payload = job.data as DiscoveryJobPayload;
          const out = await processDiscoveryJob(payload, { runtime, config, ...(opts.browserFactory ? { browserFactory: opts.browserFactory } : {}), log });
          log("discovery job finished", { jobId: payload.jobId, ...out });
          return out;
        }),
        { connection, concurrency: config.concurrency },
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
  const hb = setInterval(() => void beat(), config.heartbeatMs);

  return {
    /** Drain: let in-flight jobs finish; leases on anything interrupted expire and another worker resumes it. */
    async close() {
      status = "draining";
      await beat();
      await Promise.allSettled(workers.map((w) => w.close()));
      clearInterval(hb);
      status = "offline";
      await beat();
      connection.disconnect();
    },
  };
}
