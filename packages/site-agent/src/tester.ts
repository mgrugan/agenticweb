import { FEED_ACCEPT, parseFeed } from "@iae/integrations";
import { politeGet } from "./http.js";
import { buildUrl } from "./samples.js";
import type { ApiOp } from "./spec.js";

export interface TestRun {
  status: number;
  ok: boolean;
  latencyMs: number;
  bytes: number;
  reason: string | null;
}

export interface TestResult {
  passed: boolean;
  runs: TestRun[];
  shape: string;
  sample: unknown;
}

function looksLikeError(body: unknown): string | null {
  if (body === null || body === undefined) return "empty response";
  if (Array.isArray(body)) return body.length === 0 ? "empty list" : null;
  if (typeof body !== "object") return "not JSON";
  const o = body as Record<string, unknown>;
  const keys = Object.keys(o);
  if (keys.length === 0) return "empty object";
  if (o.success === false || o.ok === false) return "site reported failure";
  // An empty list or object under "error" means "no errors" (Kraken answers every call with "error": []).
  const hasError = Array.isArray(o.error) ? o.error.length > 0 : o.error && typeof o.error === "object" ? Object.keys(o.error).length > 0 : Boolean(o.error);
  if (hasError || (Array.isArray(o.errors) && o.errors.length)) return "site returned an error";
  if (typeof o.status === "string" && /^(error|fail)/i.test(o.status)) return "site returned an error";
  return null;
}

/** Short structural fingerprint, used to check the response shape is stable across runs. */
export function shapeOf(v: unknown, depth = 0): string {
  if (Array.isArray(v)) return `[${v.length ? shapeOf(v[0], depth + 1) : ""}]`;
  if (v && typeof v === "object") {
    if (depth >= 2) return "{…}";
    return `{${Object.keys(v as object)
      .sort()
      .slice(0, 12)
      .map((k) => `${k}:${shapeOf((v as Record<string, unknown>)[k], depth + 1)}`)
      .join(",")}}`;
  }
  return typeof v;
}

/** Call an operation `times` times (politely spaced). Passes only if every run is a 200 with a stable, non-error JSON body. */
export async function testOperation(baseUrl: string, op: ApiOp, inputs: Record<string, unknown>, times = 3): Promise<TestResult> {
  const url = buildUrl(baseUrl, op, inputs);
  const runs: TestRun[] = [];
  const shapes = new Set<string>();
  let sample: unknown = null;
  for (let i = 0; i < times; i++) {
    const started = Date.now();
    try {
      const res = await politeGet(url, { accept: op.format === "feed" ? FEED_ACCEPT : "application/json", maxBytes: 1_000_000, timeoutMs: 15_000 });
      const ct = res.headers["content-type"] ?? "";
      let reason: string | null = null;
      let body: unknown = res.body;
      if (res.status !== 200) reason = `HTTP ${res.status}`;
      else if (op.format === "feed") {
        // A news feed is read the way the engine will read it: as the small JSON form of its entries.
        body = typeof res.body === "string" ? parseFeed(res.body) : null;
        reason = !body ? "not a news feed" : (body as { items: unknown[] }).items.length < 3 ? "fewer than 3 entries" : null;
      } else if (!ct.includes("json") || typeof res.body === "string") reason = "not JSON";
      else reason = looksLikeError(res.body);
      if (!reason) {
        shapes.add(shapeOf(body));
        sample = body;
      }
      runs.push({ status: res.status, ok: !reason, latencyMs: res.latencyMs, bytes: res.text.length, reason });
      if (reason) break; // a failing call won't pass; don't keep hitting the site
    } catch (e) {
      runs.push({ status: 0, ok: false, latencyMs: Date.now() - started, bytes: 0, reason: (e as Error).message.slice(0, 120) });
      break;
    }
  }
  const passed = runs.length === times && runs.every((r) => r.ok) && shapes.size === 1;
  return { passed, runs, shape: [...shapes][0] ?? "", sample };
}
