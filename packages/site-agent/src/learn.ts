import { robotsFor } from "./robots.js";
import { sampleInputs } from "./samples.js";
import type { ApiOp, ApiSpec } from "./spec.js";
import { testOperation, type TestResult } from "./tester.js";

export interface LearnedAction {
  key: string;
  name: string;
  description: string;
  op: ApiOp;
  testedWith: Record<string, unknown>;
  test: TestResult;
}

export interface RejectedOp {
  operationId: string;
  path: string;
  reason: string;
}

export interface LearnResult {
  /** The address the tests actually used (may be upgraded to HTTPS). */
  baseUrl: string | null;
  learned: LearnedAction[];
  rejected: RejectedOp[];
  robotsSummary: string;
}

const CATEGORY: Record<string, string> = {
  open_data: "data",
  analytics: "data",
  location: "places",
  transport: "travel",
  media: "media",
  entertainment: "entertainment",
  financial: "finance",
  payment: "finance",
  text: "text",
  developer_tools: "developer",
  hosting: "developer",
  cloud: "developer",
  ecommerce: "shopping",
  search: "search",
  social: "social",
  messaging: "messaging",
  email: "messaging",
  machine_learning: "ai",
  tools: "tools",
  collaboration: "productivity",
  enterprise: "business",
  marketing: "business",
  iot: "devices",
  security: "security",
  telecom: "telecom",
};

export function categoryFor(apisGuruCategories: string[]): string {
  for (const c of apisGuruCategories) if (CATEGORY[c] && c !== "cloud") return CATEGORY[c]!;
  return apisGuruCategories.includes("cloud") ? "developer" : "web";
}

const word = (s: string) =>
  s
    .replace(/\.(json|xml|php|html?)$/i, "")
    .split(/[^A-Za-z0-9]+/)
    .filter((t) => t && !/^\d+$/.test(t) && !/^v\d+$/i.test(t))
    .join("_")
    .toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "").replace(/^(\d)/, "n$1").slice(0, 28) || "item";

function verbFor(op: ApiOp): string {
  if (op.verb) return op.verb;
  if (op.params.some((p) => /^(q|query|search|term|keywords?|text|s)$/i.test(p.name))) return "search";
  if (op.params.some((p) => p.in === "path")) return "get";
  return /s$/.test(op.path.split("/").filter((x) => x && !x.startsWith("{")).pop() ?? "") ? "list" : "get";
}

function cleanName(op: ApiOp): string {
  let s = op.summary.replace(/\s+/g, " ").replace(/[.:;]+$/, "").trim();
  if (!s || /^GET \//.test(s)) {
    const parts = op.path.split("/").filter((x) => x && !x.startsWith("{"));
    s = `${verbFor(op) === "search" ? "Search" : "Get"} ${parts.join(" ").replace(/[_-]/g, " ") || "data"}`;
  }
  s = s.charAt(0).toUpperCase() + s.slice(1);
  return s.length > 80 ? `${s.slice(0, 77)}…` : s;
}

/** Test usable operations of a spec and keep the ones that work reliably. */
/** Hosts that are templates in the description, not a real shared service. */
export const PLACEHOLDER_HOST = /(your[-_]?(domain|company|instance|site|server|org)|example\.(com|org|net)|localhost|\{|^127\.|\.local$|\.test$|\.invalid$)/i;
/** Endpoints that only describe the API itself. */
// Housekeeping endpoints at the top of an API (/status, /api/v1/health), not "…/Line/{id}/Status"-style data.
export const LOW_VALUE_PATH = /\/(health|healthz|healthcheck|ping|heartbeat)\/?$|^(\/api)?(\/v\d+(\.\d+)?)?\/(version|status|about|meta|metadata)\/?$|^\/?$/i;

export const INPUT_NAME = /^[A-Za-z_][A-Za-z0-9_]{0,63}$/;

export async function learnFromSpec(spec: ApiSpec, siteKey: string, category: string, opts: { maxTry?: number; maxActions?: number } = {}): Promise<LearnResult> {
  const rejected: RejectedOp[] = [];
  // Many descriptions still list http:// for sites that also serve HTTPS; try the secure address (live tests decide).
  if (spec.baseUrl?.startsWith("http://")) spec = { ...spec, baseUrl: spec.baseUrl.replace(/^http:/, "https:") };
  if (!spec.baseUrl || !spec.baseUrl.startsWith("https://")) {
    return { baseUrl: null, learned: [], rejected: [{ operationId: "*", path: "*", reason: spec.baseUrl ? "API is not served over HTTPS" : "no usable server address" }], robotsSummary: "not checked" };
  }
  const base = new URL(spec.baseUrl);
  if (PLACEHOLDER_HOST.test(base.hostname)) {
    return { baseUrl: null, learned: [], rejected: [{ operationId: "*", path: "*", reason: "server address is a placeholder (each customer has their own)" }], robotsSummary: "not checked" };
  }
  const robots = await robotsFor(base.origin);

  const candidates: Array<{ op: ApiOp; inputs: Record<string, unknown> }> = [];
  for (let op of spec.ops) {
    // The platform only accepts plain identifiers as input names (letters, digits, underscore).
    const badRequired = op.params.find((x) => x.required && !INPUT_NAME.test(x.name));
    if (badRequired) {
      rejected.push({ operationId: op.operationId, path: op.path, reason: `input name "${badRequired.name}" is not a plain identifier` });
      continue;
    }
    if (op.params.some((x) => !INPUT_NAME.test(x.name))) op = { ...op, params: op.params.filter((x) => INPUT_NAME.test(x.name)) };
    if (op.blocker) {
      rejected.push({ operationId: op.operationId, path: op.path, reason: op.blocker });
      continue;
    }
    if (LOW_VALUE_PATH.test(op.path)) {
      rejected.push({ operationId: op.operationId, path: op.path, reason: "housekeeping endpoint (health/version), not useful to people" });
      continue;
    }
    const staticPath = `${base.pathname.replace(/\/$/, "")}${op.path.split("{")[0]}`;
    if (!robots.allows(staticPath || "/")) {
      rejected.push({ operationId: op.operationId, path: op.path, reason: "disallowed by robots.txt" });
      continue;
    }
    if (op.params.filter((p) => p.in === "path").length > 2) {
      rejected.push({ operationId: op.operationId, path: op.path, reason: "needs too many specific identifiers" });
      continue;
    }
    const inputs = sampleInputs(op);
    if (!inputs) {
      rejected.push({ operationId: op.operationId, path: op.path, reason: "needs inputs we can't fill without guessing (e.g. a record ID)" });
      continue;
    }
    candidates.push({ op, inputs });
  }
  // Prefer simple, well-described operations.
  candidates.sort((a, b) => a.op.params.filter((p) => p.required).length - b.op.params.filter((p) => p.required).length || Number(!a.op.summary) - Number(!b.op.summary));

  const learned: LearnedAction[] = [];
  const keys = new Set<string>();
  for (const c of candidates.slice(0, opts.maxTry ?? 10)) {
    if (learned.length >= (opts.maxActions ?? 6)) break;
    const test = await testOperation(spec.baseUrl, c.op, c.inputs);
    if (!test.passed) {
      const bad = test.runs.find((r) => !r.ok);
      rejected.push({ operationId: c.op.operationId, path: c.op.path, reason: `failed live test: ${bad?.reason ?? "unstable response shape"}` });
      continue;
    }
    const resource = word(c.op.tags[0] ?? c.op.path.split("/").filter((x) => x && !x.startsWith("{") && word(x) !== "item").pop() ?? "data");
    let key = `${category}.${siteKey}_${resource}.${verbFor(c.op)}`;
    for (let n = 2; keys.has(key); n++) key = `${category}.${siteKey}_${resource}${n}.${verbFor(c.op)}`;
    keys.add(key);
    learned.push({ key, name: cleanName(c.op), description: (c.op.description || c.op.summary).replace(/\s+/g, " ").trim().slice(0, 400), op: c.op, testedWith: c.inputs, test });
  }
  return { baseUrl: spec.baseUrl, learned, rejected, robotsSummary: robots.summary };
}
