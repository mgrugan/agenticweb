/** Server-side helpers shared by the consumer and business routes. Keys never reach the browser. */
import { createHash } from "node:crypto";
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
      ...proxyHeaders(),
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

// Cloudflare's published edge ranges (https://www.cloudflare.com/ips/). Only a request that reached us from one of
// these carries a cf-connecting-ip we can believe; anyone calling the Render address directly could forge it.
const CF_V4 = ["173.245.48.0/20", "103.21.244.0/22", "103.22.200.0/22", "103.31.4.0/22", "141.101.64.0/18", "108.162.192.0/18", "190.93.240.0/20", "188.114.96.0/20", "197.234.240.0/22", "198.41.128.0/17", "162.158.0.0/15", "104.16.0.0/13", "104.24.0.0/14", "172.64.0.0/13", "131.0.72.0/22"];
const CF_V6 = ["2400:cb00", "2606:4700", "2803:f800", "2405:b500", "2405:8100", "2a06:98c", "2c0f:f248"];
const v4 = (ip: string) => ip.split(".").reduce((n, o) => (n << 8) + Number(o), 0) >>> 0;
export function isCloudflareIp(ip: string): boolean {
  if (/^\d+\.\d+\.\d+\.\d+$/.test(ip)) {
    const n = v4(ip);
    return CF_V4.some((r) => {
      const [base, bits] = r.split("/");
      const mask = Number(bits) === 0 ? 0 : (~0 << (32 - Number(bits))) >>> 0;
      return (n & mask) === (v4(base!) & mask);
    });
  }
  const l = ip.toLowerCase();
  return CF_V6.some((p) => l.startsWith(p));
}

/**
 * The caller's IP for rate limiting. Render's edge appends the address it saw as the last X-Forwarded-For entry
 * (earlier entries are whatever the caller sent). When that address is Cloudflare's, the visitor's own address is
 * Cloudflare's cf-connecting-ip; otherwise the last entry is the visitor.
 */
export function clientIp(req: Request): string {
  const hops = (req.headers.get("x-forwarded-for") ?? "").split(",").map((s) => s.trim()).filter(Boolean);
  const edge = hops.at(-1);
  const cf = req.headers.get("cf-connecting-ip")?.trim();
  if (edge && cf && isCloudflareIp(edge)) return cf;
  return edge || "unknown";
}

/** Signature the API checks to believe what this server tells it (shared DEMO_KEY_SECRET; see apps/api/src/abuse.ts). */
function proxyAuth(): string | null {
  const s = process.env.DEMO_KEY_SECRET;
  return s ? createHash("sha256").update(`iae-proxy:${s}`).digest("hex") : null;
}
/** Headers for a call made on behalf of a visitor (their IP), or for this server's own calls (no IP). */
export function proxyHeaders(visitorIp?: string): Record<string, string> {
  const auth = proxyAuth();
  if (!auth) return {};
  return { "x-iae-proxy-auth": auth, ...(visitorIp && visitorIp !== "unknown" ? { "x-iae-client-ip": visitorIp } : {}) };
}

/**
 * Public passthrough to the API on this site's own domain (for companies: REST, MCP, docs).
 * Forwards only the caller's own credentials. Never adds a key.
 */
export async function passthrough(req: Request, path: string): Promise<Response> {
  const url = new URL(req.url);
  const headers: Record<string, string> = proxyHeaders(clientIp(req));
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
