import { z } from "zod";
import { parsePrivateAllowlist } from "@iae/database";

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
  GLOBAL_DAILY_BUDGET_USD: z.coerce.number().default(25),
  ENABLE_DEMO_ENDPOINTS: z
    .string()
    .default("false")
    .transform((v) => v === "true" || v === "1"),
  TEST_SERVICES_URL: z.string().default("http://localhost:4100"),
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
    corsOrigins: e.CORS_ORIGINS.split(",").map((s) => s.trim()).filter(Boolean),
    privateHostAllowlist: parsePrivateAllowlist(e.PRIVATE_HOST_ALLOWLIST),
  };
}
