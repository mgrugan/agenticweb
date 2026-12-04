import type { FastifyReply, FastifyRequest } from "fastify";
import type { Queue } from "bullmq";
import type { Redis } from "ioredis";
import { authenticateApiKey, type AuthContext, type Database, type Runtime } from "@iae/database";
import type { ApiScope } from "@iae/shared-types";
import type { ApiConfig } from "./config.js";
import { ApiError } from "./errors.js";

export interface AppContext {
  db: Database;
  runtime: Runtime;
  config: ApiConfig;
  queues: { discovery: Queue; benchmark: Queue };
  redis: Redis;
}

declare module "fastify" {
  interface FastifyRequest {
    auth: AuthContext | null;
  }
}

function extractKey(req: FastifyRequest): string | null {
  const h = req.headers.authorization;
  if (h?.startsWith("Bearer ")) return h.slice(7).trim();
  const x = req.headers["x-api-key"];
  return typeof x === "string" ? x.trim() : null;
}

/** Authenticate the request's API key (org-scoped). Keys are stored as SHA-256 hashes only. */
export function authHook(db: Database) {
  return async (req: FastifyRequest, _reply: FastifyReply) => {
    req.auth = null;
    const key = extractKey(req);
    if (!key) throw new ApiError(401, "UNAUTHENTICATED", "missing API key (Authorization: Bearer iae_...)");
    const auth = await authenticateApiKey(db, key);
    if (!auth) throw new ApiError(401, "UNAUTHENTICATED", "invalid or revoked API key");
    req.auth = auth;
  };
}

export function requireScope(req: FastifyRequest, ...scopes: ApiScope[]): AuthContext {
  const a = req.auth;
  if (!a) throw new ApiError(401, "UNAUTHENTICATED", "authentication required");
  if (a.scopes.includes("admin")) return a;
  if (!scopes.some((s) => a.scopes.includes(s))) throw new ApiError(403, "INSUFFICIENT_SCOPE", `requires one of scopes: ${scopes.join(", ")}`);
  return a;
}

/** Admin keys see every execution in the org; any other key sees only its own agent's (none if it has no agent). */
const NO_AGENT = "00000000-0000-0000-0000-000000000000";
export function ownerScope(a: { scopes: string[]; agentId: string | null }): string | undefined {
  return a.scopes.includes("admin") ? undefined : (a.agentId ?? NO_AGENT);
}
