import { type NextRequest, NextResponse } from "next/server";
import { deriveKey } from "@/lib/server/derive-key";
import { proxyHeaders } from "@/lib/server/upstream";

/**
 * Server-side proxy to the IAE API. The dashboard API key lives only in the
 * server environment and is attached here; the browser never sees it.
 */
export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const API_URL = (process.env.IAE_API_URL ?? (process.env.IAE_API_HOSTPORT ? `http://${process.env.IAE_API_HOSTPORT}` : "http://localhost:4000")).replace(/\/$/, "");

/** Dashboard key: explicit, or derived from the deployment's DEMO_KEY_SECRET (same rule as the seed). */
function dashboardKey(): string | undefined {
  if (process.env.IAE_DASHBOARD_API_KEY) return process.env.IAE_DASHBOARD_API_KEY;
  return deriveKey("00000000");
}
const TIMEOUT_MS = 60_000;

type Ctx = { params: Promise<{ path: string[] }> };

function errorResponse(status: number, code: string, message: string, details?: unknown) {
  return NextResponse.json({ error: { code, message, ...(details !== undefined ? { details } : {}) } }, { status });
}

async function proxy(req: NextRequest, ctx: Ctx): Promise<NextResponse> {
  const { path } = await ctx.params;
  const segments = (path ?? []).map((s) => encodeURIComponent(decodeURIComponent(s)));
  if (segments.some((s) => s === ".." || s === ".")) {
    return errorResponse(400, "BAD_PATH", "Invalid path");
  }
  const target = `${API_URL}/${segments.join("/")}${req.nextUrl.search}`;

  const headers: Record<string, string> = { ...proxyHeaders(), accept: "application/json" };
  const apiKey = dashboardKey();
  if (apiKey) headers.authorization = `Bearer ${apiKey}`;
  const contentType = req.headers.get("content-type");
  const idem = req.headers.get("idempotency-key");
  if (idem) headers["idempotency-key"] = idem;

  let body: string | undefined;
  if (req.method !== "GET" && req.method !== "HEAD") {
    body = await req.text();
    if (body) headers["content-type"] = contentType ?? "application/json";
    else if (req.method === "POST") {
      body = "{}";
      headers["content-type"] = "application/json";
    } else body = undefined;
  }

  let upstream: Response;
  try {
    upstream = await fetch(target, {
      method: req.method,
      headers,
      body,
      cache: "no-store",
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
  } catch (e) {
    const timeout = e instanceof Error && (e.name === "TimeoutError" || e.name === "AbortError");
    return errorResponse(
      timeout ? 504 : 502,
      timeout ? "UPSTREAM_TIMEOUT" : "UPSTREAM_UNAVAILABLE",
      timeout ? `IAE API did not respond within ${TIMEOUT_MS / 1000}s` : `Could not reach the IAE API at ${API_URL}`,
    );
  }

  const text = await upstream.text();
  const outHeaders = new Headers({ "cache-control": "no-store" });
  const upstreamType = upstream.headers.get("content-type");
  if (upstreamType) outHeaders.set("content-type", upstreamType);
  for (const h of ["x-request-id", "x-ratelimit-remaining", "x-ratelimit-limit", "retry-after"]) {
    const v = upstream.headers.get(h);
    if (v) outHeaders.set(h, v);
  }

  if (upstream.status === 204 || text === "") {
    return new NextResponse(upstream.status === 204 ? null : "", { status: upstream.status, headers: outHeaders });
  }

  // Normalise non-JSON upstream errors into the standard error shape.
  if (!upstream.ok && !(upstreamType ?? "").includes("json")) {
    return errorResponse(upstream.status, "UPSTREAM_ERROR", text.slice(0, 500) || `HTTP ${upstream.status}`);
  }

  return new NextResponse(text, { status: upstream.status, headers: outHeaders });
}

export const GET = proxy;
export const POST = proxy;
export const DELETE = proxy;
export const PUT = proxy;
export const PATCH = proxy;
