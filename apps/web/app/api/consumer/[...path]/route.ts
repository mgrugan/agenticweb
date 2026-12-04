import { clientIp, consumerKey, jsonError, rateLimited, upstream } from "@/lib/server/upstream";

/**
 * Consumer proxy. Only these calls are allowed, with a restricted (non-admin) key:
 *   GET  /v1/actions            list
 *   POST /v1/actions/search     search
 *   GET  /v1/actions/:key       one action
 *   POST /v1/executions         run an action (always in the sandbox environment in this MVP)
 */
export const dynamic = "force-dynamic";

type Ctx = { params: Promise<{ path: string[] }> };

async function handle(req: Request, ctx: Ctx, method: "GET" | "POST") {
  const { path } = await ctx.params;
  const p = `/${path.map((s) => encodeURIComponent(decodeURIComponent(s))).join("/")}`;
  const search = new URL(req.url).search;

  let body: unknown;
  if (method === "GET" && p === "/v1/actions") {
    // pass query through
  } else if (method === "GET" && /^\/v1\/actions\/[A-Za-z0-9._-]+$/.test(p)) {
    // one action
  } else if (method === "POST" && p === "/v1/actions/search") {
    const b = (await req.json().catch(() => ({}))) as { query?: unknown; category?: unknown };
    const category = typeof b.category === "string" && /^[a-z0-9_-]{1,40}$/.test(b.category) ? b.category : null;
    body = { query: typeof b.query === "string" ? b.query.slice(0, 200) : "", status: "active", ...(category ? { category, limit: 120 } : { limit: 30 }) };
  } else if (method === "POST" && p === "/v1/executions") {
    if (rateLimited(`run:${clientIp(req)}`, 30, 60_000)) return jsonError(429, "Too many requests. Please wait a minute.");
    const b = (await req.json().catch(() => ({}))) as { action?: unknown; inputs?: unknown };
    if (typeof b.action !== "string") return jsonError(400, "Missing action");
    const inputs = b.inputs && typeof b.inputs === "object" && !Array.isArray(b.inputs) ? b.inputs : {};
    body = { action: b.action, inputs, constraints: { environment: "sandbox" } };
  } else {
    return jsonError(404, "Not found");
  }

  try {
    const res = await upstream(method, `${p}${method === "GET" ? search : ""}`, consumerKey(), body);
    return new Response(await res.text(), { status: res.status, headers: { "content-type": "application/json", "cache-control": "no-store" } });
  } catch {
    return jsonError(502, "The service is unavailable right now. Please try again shortly.");
  }
}

export const GET = (req: Request, ctx: Ctx) => handle(req, ctx, "GET");
export const POST = (req: Request, ctx: Ctx) => handle(req, ctx, "POST");
