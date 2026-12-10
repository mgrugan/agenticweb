import { actionsByKeys, searchActions } from "@iae/database";
import { clauses, lookup, type ActionDTO, type AskActionDTO, type AskPartDTO, type AskRequest, type AskResponseDTO, type ExecutionRequest, type ExecutionResultDTO } from "@iae/shared-types";
import { sql } from "drizzle-orm";
import type { AppContext } from "./context.js";
import { searchIndex, type Slim } from "./search-index.js";

type Principal = { orgId: string; agentId: string | null; actor: string; scopes: string[] };
type Log = (msg: string, extra?: Record<string, unknown>) => void;

/* ---------- recent results ---------- */

/**
 * Read-only actions called again with the same inputs within a short window reuse the recent result
 * instead of calling the site again, and identical calls made at the same moment share one call. The
 * reply says so (`cached`, `ageMs`), and `constraints.maxAgeSeconds: 0` always calls the site.
 * Only verified, read-only results are kept, per organisation and agent, in this server's memory.
 */
const DEFAULT_MAX_AGE_S = Math.min(300, Math.max(0, Number(process.env.RESULT_CACHE_SECONDS ?? 30)));
const KEEP = 3_000;
const MAX_BYTES = 200_000;
const recent = new Map<string, { at: number; result: ExecutionResultDTO }>();
const inFlight = new Map<string, Promise<ExecutionResultDTO>>();

/** Object keys in a fixed order, so the same inputs always make the same cache key. */
function stable(value: unknown): string {
  if (value === null || typeof value !== "object") return JSON.stringify(value) ?? "null";
  if (Array.isArray(value)) return `[${value.map(stable).join(",")}]`;
  const o = value as Record<string, unknown>;
  return `{${Object.keys(o).sort().map((k) => `${JSON.stringify(k)}:${stable(o[k])}`).join(",")}}`;
}

export function clearRecentResults(): void {
  recent.clear();
  inFlight.clear();
}

/** Whether an action only reads. Taken from the search index when it is built, otherwise from one small query, remembered for ten minutes. */
const readOnly = new Map<string, { at: number; read: boolean }>();
async function isReadOnly(ctx: AppContext, orgId: string, action: string, log?: Log): Promise<boolean> {
  const index = searchIndex(ctx.db, orgId, log);
  const at = index?.byKey.get(action);
  if (index && at !== undefined) return index.docs[at]!.sideEffect === "read";
  const k = `${orgId}|${action}`;
  const known = readOnly.get(k);
  if (known && Date.now() - known.at < 600_000) return known.read;
  const [row] = (await ctx.db.execute(sql`select side_effect from actions where org_id = ${orgId} and key = ${action} and status = 'active' limit 1`)) as unknown as Array<{ side_effect: string }>;
  const read = row?.side_effect === "read";
  if (readOnly.size > 5_000) readOnly.clear();
  readOnly.set(k, { at: Date.now(), read });
  return read;
}

/** Run an action, reusing a recent identical read-only result when the caller allows it. */
export async function executeWithRecent(ctx: AppContext, principal: Principal, body: ExecutionRequest, log?: Log): Promise<ExecutionResultDTO> {
  const { maxAgeSeconds, ...constraints } = body.constraints;
  const request: ExecutionRequest = { ...body, constraints };
  const run = () => ctx.runtime.executionService.execute(principal, request);
  const maxAgeMs = (maxAgeSeconds ?? DEFAULT_MAX_AGE_S) * 1000;
  // A call that forces a strategy, or comes from an admin key (the platform's own checks), is asking to
  // exercise the site itself, so it is never answered from a recent result.
  const plain = !body.idempotencyKey && !body.approvalId && !constraints.strategy && !principal.scopes.includes("admin");
  if (!(maxAgeMs > 0 && plain) || !(await isReadOnly(ctx, principal.orgId, body.action, log))) return run();

  const key = `${principal.orgId}|${principal.agentId ?? ""}|${constraints.environment ?? ""}|${body.service ?? ""}|${body.action}|${stable(body.inputs)}`;
  const hit = recent.get(key);
  if (hit && Date.now() - hit.at <= maxAgeMs) return { ...hit.result, cached: true, ageMs: Date.now() - hit.at };

  const pending = inFlight.get(key);
  if (pending) return pending.then((result) => ({ ...result, cached: true, ageMs: 0 }));
  const mine = run().finally(() => inFlight.delete(key));
  inFlight.set(key, mine);
  const result = await mine;
  if (result.execution.status === "VERIFIED_SUCCESS" && JSON.stringify(result.output ?? null).length <= MAX_BYTES) {
    recent.delete(key);
    recent.set(key, { at: Date.now(), result });
    // Oldest first out.
    if (recent.size > KEEP) recent.delete(recent.keys().next().value as string);
  }
  return result;
}

/* ---------- one call for a whole question ---------- */

const card = (a: ActionDTO): AskActionDTO => ({
  key: a.key,
  name: a.name,
  description: a.description,
  site: a.serviceSlug,
  needsInput: (((a.inputSchema as { required?: unknown[] } | null)?.required ?? []) as unknown[]).length > 0,
  inputSchema: a.inputSchema,
});

/**
 * Answer the lookups for a whole question in one request: split it into its parts, find a read-only
 * action for each, and run the ones that need no input at the same time. No model is involved; the
 * caller (an agent) reads the results. Parts that need inputs come back with the matching actions so
 * the caller can run one itself.
 */
export async function ask(ctx: AppContext, principal: Principal, req: AskRequest, log?: Log): Promise<AskResponseDTO> {
  const started = Date.now();
  const parts = clauses(req.question).filter((p) => p.length > 0);
  const index = searchIndex(ctx.db, principal.orgId, log);
  // The built-in demo sites only count where the demo endpoints are switched on (local and test setups).
  const demos = ctx.config.ENABLE_DEMO_ENDPOINTS;
  const usable = (d: { sideEffect: string; serviceSlug: string }) => d.sideEffect === "read" && (demos || !d.serviceSlug.startsWith("demo-"));

  const found = await Promise.all(
    parts.map(async (query): Promise<ActionDTO[]> => {
      if (index) return actionsByKeys(ctx.db, principal.orgId, lookup<Slim>(index, query, 5, usable).map((d) => d.key));
      const res = await searchActions(ctx.db, principal.orgId, { query, status: "active", match: "any", limit: 8, offset: 0 });
      return res.items.filter(usable).slice(0, 5);
    }),
  );

  const out = await Promise.all(
    parts.map(async (query, i): Promise<AskPartDTO> => {
      const candidates = (found[i] ?? []).filter((a) => a.status === "active").map(card);
      const pick = candidates.slice(0, 3).find((a) => !a.needsInput) ?? null;
      const base = { query, action: pick, status: null, output: null, error: null, executionId: null, cached: false, ageMs: 0, alternatives: candidates.filter((a) => a.key !== pick?.key) };
      if (!pick || !req.run) return base;
      try {
        const r = await executeWithRecent(
          ctx,
          principal,
          { action: pick.key, inputs: {}, constraints: { environment: "sandbox", ...(req.maxAgeSeconds !== undefined ? { maxAgeSeconds: req.maxAgeSeconds } : {}) } },
          log,
        );
        return { ...base, status: r.execution.status, output: r.output, error: r.execution.error, executionId: r.execution.id, cached: r.cached ?? false, ageMs: r.ageMs ?? 0 };
      } catch (e) {
        return { ...base, status: "FAILED", error: (e as Error).message.slice(0, 300) };
      }
    }),
  );
  return { question: req.question, parts: out, ms: Date.now() - started };
}
