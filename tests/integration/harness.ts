/**
 * Integration harness: real PostgreSQL (fresh test database), real Redis (dedicated DB index),
 * the deterministic test services, the Fastify API (via inject) and an in-process BullMQ worker
 * running the production discovery processor.
 */
import { randomBytes } from "node:crypto";
import postgres from "postgres";
import { Redis } from "ioredis";
import { Worker } from "bullmq";
import { createDb, createRuntime, runMigrations, seed, DEV_ADMIN_KEY, DEV_AGENT_KEY } from "@iae/database";
import { buildTestServices } from "@iae/test-services";
import { QUEUES, type DiscoveryJobPayload } from "@iae/shared-types";
import { buildApp } from "../../apps/api/src/app.js";
import { loadConfig } from "../../apps/api/src/config.js";
import { loadWorkerConfig } from "../../apps/worker/src/config.js";
import { processDiscoveryJob } from "@iae/database";

export const TEST_DB_URL = process.env.TEST_DATABASE_URL ?? "postgres://iae:iae@localhost:5432/iae_test";
export const TEST_REDIS_URL = process.env.TEST_REDIS_URL ?? "redis://localhost:6379/15";
const TS_PORT = Number(process.env.TEST_SERVICES_TEST_PORT ?? 4199);

export async function infraAvailable(): Promise<boolean> {
  const admin = postgres(TEST_DB_URL.replace(/\/[^/]+$/, "/postgres"), { max: 1, connect_timeout: 3, onnotice: () => undefined });
  const r = new Redis(TEST_REDIS_URL, { lazyConnect: true, maxRetriesPerRequest: 0, connectTimeout: 2000 });
  try {
    await admin`select 1`;
    await r.connect();
    await r.ping();
    return true;
  } catch {
    return false;
  } finally {
    await admin.end({ timeout: 1 }).catch(() => undefined);
    r.disconnect();
  }
}

export async function startHarness() {
  process.env.CREDENTIAL_ENCRYPTION_KEY ??= randomBytes(32).toString("hex");
  process.env.SKIP_SKILLS = "true"; // tests use only the built-in test services
  const dbName = TEST_DB_URL.split("/").pop()!.split("?")[0]!;
  const admin = postgres(TEST_DB_URL.replace(/\/[^/]+$/, "/postgres"), { max: 1, onnotice: () => undefined });
  await admin.unsafe(`drop database if exists ${dbName} with (force)`);
  await admin.unsafe(`create database ${dbName}`);
  await admin.end();
  await runMigrations(TEST_DB_URL);

  const tsUrl = `http://localhost:${TS_PORT}`;
  const services = buildTestServices({ baseUrl: tsUrl });
  await services.app.listen({ host: "127.0.0.1", port: TS_PORT });

  const { db, close } = createDb(TEST_DB_URL, 10);
  await seed(db, { testServicesUrl: tsUrl });

  const redis = new Redis(TEST_REDIS_URL, { maxRetriesPerRequest: null });
  await redis.flushdb();
  const allow = `localhost:${TS_PORT},127.0.0.1:${TS_PORT}`;
  const config = loadConfig({ ...process.env, PRIVATE_HOST_ALLOWLIST: allow, ENABLE_DEMO_ENDPOINTS: "true", TEST_SERVICES_URL: tsUrl, RATE_LIMIT_PER_MINUTE: "100000", REDIS_URL: TEST_REDIS_URL, EXECUTION_PROVIDER: "deterministic" });
  const { app } = await buildApp({ db, config, logger: false, redis });
  await app.ready();

  const workerConfig = { ...loadWorkerConfig({ ...process.env, PRIVATE_HOST_ALLOWLIST: allow, WORKER_ID: "test-worker" }) };
  const runtime = createRuntime({ db, privateHostAllowlist: workerConfig.privateHostAllowlist, source: "worker" });
  const workerConn = new Redis(TEST_REDIS_URL, { maxRetriesPerRequest: null });
  const worker = new Worker<DiscoveryJobPayload>(QUEUES.discovery, async (job) => processDiscoveryJob(job.data, { runtime, config: workerConfig }), { connection: workerConn, concurrency: 2 });

  const call = async <T = unknown>(method: "GET" | "POST" | "DELETE", url: string, opts: { key?: string | null; body?: unknown; headers?: Record<string, string> } = {}) => {
    const key = opts.key === undefined ? DEV_ADMIN_KEY : opts.key;
    const res = await app.inject({
      method,
      url,
      headers: { ...(key ? { authorization: `Bearer ${key}` } : {}), ...(opts.body !== undefined ? { "content-type": "application/json" } : {}), ...(opts.headers ?? {}) },
      ...(opts.body !== undefined ? { payload: JSON.stringify(opts.body) } : {}),
    });
    return { status: res.statusCode, body: (res.body ? JSON.parse(res.body) : null) as T };
  };

  const waitForJob = async (id: string, timeoutMs = 60_000) => {
    const start = Date.now();
    for (;;) {
      const r = await call<{ status: string }>("GET", `/v1/discovery/jobs/${id}`);
      if (!["queued", "running"].includes(r.body.status)) return r.body as Record<string, unknown> & { status: string };
      if (Date.now() - start > timeoutMs) throw new Error(`job ${id} did not finish (status ${r.body.status})`);
      await new Promise((res) => setTimeout(res, 250));
    }
  };

  const stop = async () => {
    await worker.close();
    workerConn.disconnect();
    await app.close();
    redis.disconnect();
    await services.app.close();
    await close();
  };

  return { app, db, call, waitForJob, stop, services, adminKey: DEV_ADMIN_KEY, agentKey: DEV_AGENT_KEY };
}

export type Harness = Awaited<ReturnType<typeof startHarness>>;
