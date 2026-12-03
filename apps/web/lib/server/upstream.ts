/** Server-side helpers shared by the consumer and business routes. Keys never reach the browser. */

export const API_URL = (
  process.env.IAE_API_URL ?? (process.env.IAE_API_HOSTPORT ? `http://${process.env.IAE_API_HOSTPORT}` : "http://localhost:4000")
).replace(/\/$/, "");

/** The API's public address, shown to companies for MCP and REST access. */
export const PUBLIC_API_URL = (process.env.IAE_PUBLIC_API_URL ?? process.env.IAE_API_URL ?? "http://localhost:4000").replace(/\/$/, "");

function derived(prefix: string): string | undefined {
  const body = (process.env.DEMO_KEY_SECRET ?? "").replace(/[^A-Za-z0-9_-]/g, "");
  return body.length >= 20 ? `iae_${prefix}_${body}` : undefined;
}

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

export function clientIp(req: Request): string {
  return (req.headers.get("x-forwarded-for") ?? "").split(",")[0]!.trim() || "unknown";
}
