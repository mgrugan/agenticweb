/** Server-side helpers shared by the consumer and business routes. Keys never reach the browser. */
import { deriveKey } from "./derive-key";

export const API_URL = (
  process.env.IAE_API_URL ?? (process.env.IAE_API_HOSTPORT ? `http://${process.env.IAE_API_HOSTPORT}` : "http://localhost:4000")
).replace(/\/$/, "");

/** The API's public address, shown to companies for MCP and REST access. */
export const PUBLIC_API_URL = (process.env.IAE_PUBLIC_API_URL ?? process.env.IAE_API_URL ?? "http://localhost:4000").replace(/\/$/, "");

const derived = (prefix: string) => deriveKey(prefix);

/** Admin key: used only by narrow server routes (issuing company keys). */
export const adminKey = () => process.env.IAE_DASHBOARD_API_KEY ?? derived("00000000");

/** Restricted key used by the consumer app: search, view and run actions only. */
export const consumerKey = () => process.env.IAE_CONSUMER_API_KEY ?? derived("00000001");

export async function upstream(method: string, path: string, key: string | undefined, body?: unknown): Promise<Response> {
  return fetch(`${API_URL}${path}`, {
    method,
    headers: {
      accept: "application/json",
      ...(key ? { authorization: `Bearer ${key}` } : {}),
      ...(body !== undefined ? { "content-type": "application/json" } : {}),
    },
    body: body !== undefined ? JSON.stringify(body) : undefined,
    cache: "no-store",
    signal: AbortSignal.timeout(60_000),
  });
}

export function jsonError(status: number, message: string) {
  return Response.json({ error: { code: "ERROR", message } }, { status });
}

/** Tiny in-memory fixed-window limiter (per process). Enough to stop casual abuse of a demo. */
const hits = new Map<string, { count: number; resetAt: number }>();
export function rateLimited(bucket: string, limit: number, windowMs: number): boolean {
  const now = Date.now();
  const h = hits.get(bucket);
  if (!h || h.resetAt < now) {
    hits.set(bucket, { count: 1, resetAt: now + windowMs });
    return false;
  }
  h.count += 1;
  return h.count > limit;
}

/**
 * The caller's IP for rate limiting. Production sits behind Cloudflare, which sets `cf-connecting-ip` itself
 * (a forged one is rejected at the edge). The first X-Forwarded-For entry is whatever the caller sent, so it is
 * never trusted; without Cloudflare the last entry (appended by the nearest proxy) is used.
 */
export function clientIp(req: Request): string {
  const cf = req.headers.get("cf-connecting-ip")?.trim();
  if (cf) return cf;
  const hops = (req.headers.get("x-forwarded-for") ?? "").split(",").map((s) => s.trim()).filter(Boolean);
  return hops.at(-1) || "unknown";
}

/**
 * Public passthrough to the API on this site's own domain (for companies: REST, MCP, docs).
 * Forwards only the caller's own credentials. Never adds a key.
 */
export async function passthrough(req: Request, path: string): Promise<Response> {
  const url = new URL(req.url);
  const headers: Record<string, string> = {};
  for (const h of ["authorization", "x-api-key", "content-type", "accept", "idempotency-key", "mcp-protocol-version"]) {
    const v = req.headers.get(h);
    if (v) headers[h] = v;
  }
  const body = req.method === "GET" || req.method === "HEAD" ? undefined : await req.text();
  try {
    const res = await fetch(`${API_URL}${path}${url.search}`, { method: req.method, headers, body, cache: "no-store", signal: AbortSignal.timeout(60_000) });
    const out = new Headers();
    for (const h of ["content-type", "cache-control", "x-request-id", "x-ratelimit-remaining", "retry-after", "mcp-session-id"]) {
      const v = res.headers.get(h);
      if (v) out.set(h, v);
    }
    return new Response(res.body, { status: res.status, headers: out });
  } catch {
    return jsonError(502, "The API is unavailable right now. Please try again shortly.");
  }
}
