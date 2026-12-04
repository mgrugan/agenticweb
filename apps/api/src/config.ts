import { z } from "zod";
import { resolvePrivateHostAllowlist, resolveTestServicesUrl } from "@iae/database";

const EnvZ = z.object({
  NODE_ENV: z.string().default("development"),
  API_HOST: z.string().default("0.0.0.0"),
  API_PORT: z.coerce.number().int().default(4000),
  DATABASE_URL: z.string().default("postgres://iae:iae@localhost:5432/iae"),
  REDIS_URL: z.string().default("redis://localhost:6379"),
  CORS_ORIGINS: z.string().default("http://localhost:3000"),
  PRIVATE_HOST_ALLOWLIST: z.string().default(""),
  EXECUTION_PROVIDER: z.enum(["deterministic", "anthropic", "none"]).default("deterministic"),
  EXECUTION_MODEL: z.string().optional(),
  RATE_LIMIT_PER_MINUTE: z.coerce.number().int().default(600),
  /** All requests from one client IP, across every key it uses. */
  RATE_LIMIT_PER_IP_PER_MINUTE: z.coerce.number().int().default(900),
  /** Requests per key per UTC day (admin keys exempt). */
  KEY_DAILY_LIMIT: z.coerce.number().int().default(20_000),
  /** Bad or unknown keys from one IP before it is locked out for AUTH_LOCKOUT_MINUTES. */
  AUTH_FAILURES_BEFORE_LOCKOUT: z.coerce.number().int().default(10),
  AUTH_LOCKOUT_MINUTES: z.coerce.number().int().default(15),
  GLOBAL_DAILY_BUDGET_USD: z.coerce.number().default(25),
  ENABLE_DEMO_ENDPOINTS: z
    .string()
    .default("false")
    .transform((v) => v === "true" || v === "1"),
  /** Single-instance deployments: run the discovery/benchmark worker inside the API process. */
  EMBED_WORKER: z
    .string()
    .default("false")
    .transform((v) => v === "true" || v === "1"),
  WORKER_CONCURRENCY: z.coerce.number().int().min(1).max(16).default(2),
  /** Demo deployments: serve the deterministic test services privately on 127.0.0.1:EMBED_TEST_SERVICES_PORT. */
  EMBED_TEST_SERVICES: z
    .string()
    .default("false")
    .transform((v) => v === "true" || v === "1"),
  EMBED_TEST_SERVICES_PORT: z.coerce.number().int().default(4100),
  RUN_MIGRATIONS_ON_START: z
    .string()
    .default("false")
    .transform((v) => v === "true" || v === "1"),
});

export type ApiConfig = ReturnType<typeof loadConfig>;

export function loadConfig(env: NodeJS.ProcessEnv = process.env) {
  const e = EnvZ.parse(env);
  return {
    ...e,
    TEST_SERVICES_URL: resolveTestServicesUrl(env),
    corsOrigins: e.CORS_ORIGINS.split(",").map((s) => s.trim()).filter(Boolean),
    privateHostAllowlist: resolvePrivateHostAllowlist(env),
  };
}
