import os from "node:os";
import { randomUUID } from "node:crypto";
import { z } from "zod";
import { parsePrivateAllowlist } from "@iae/database";

const EnvZ = z.object({
  DATABASE_URL: z.string().default("postgres://iae:iae@localhost:5432/iae"),
  REDIS_URL: z.string().default("redis://localhost:6379"),
  WORKER_CONCURRENCY: z.coerce.number().int().min(1).max(64).default(2),
  WORKER_ID: z.string().optional(),
  WORKER_QUEUES: z.string().default("discovery,benchmark"),
  PRIVATE_HOST_ALLOWLIST: z.string().default(""),
  GLOBAL_DAILY_BUDGET_USD: z.coerce.number().default(25),
  COMPUTE_COST_PER_CALL_USD: z.coerce.number().default(0.0002),
  JOB_LEASE_MS: z.coerce.number().int().default(60_000),
  HEARTBEAT_MS: z.coerce.number().int().default(5_000),
  ENABLE_BROWSER: z
    .string()
    .default("true")
    .transform((v) => v === "true" || v === "1"),
});

export type WorkerConfig = ReturnType<typeof loadWorkerConfig>;

export function loadWorkerConfig(env: NodeJS.ProcessEnv = process.env) {
  const e = EnvZ.parse(env);
  return {
    ...e,
    workerId: e.WORKER_ID ?? `${os.hostname()}-${process.pid}-${randomUUID().slice(0, 6)}`,
    hostname: os.hostname(),
    queues: e.WORKER_QUEUES.split(",").map((s) => s.trim()).filter(Boolean),
    privateHostAllowlist: parsePrivateAllowlist(e.PRIVATE_HOST_ALLOWLIST),
  };
}
