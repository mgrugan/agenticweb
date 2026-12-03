import {
  validateSchemaLite,
  type ExecutionEnvironment,
  type SideEffect,
  type WorkflowDefinition,
  type WorkflowStep,
} from "@iae/shared-types";
import type { BrowserSession, BrowserSessionFactory, ConnectorOperation, ConnectorResolver } from "@iae/integrations";
import { evaluateCondition, getPath, resolveValue, type Context } from "@iae/workflow-compiler";
import type { EvidenceItem } from "@iae/verification-engine";
import { classifyError, classifyHttpFailure, StepFailure } from "./failures.js";

export interface BrowserTarget {
  origin: string;
  approvedSelectors: string[];
}

export interface RunOptions {
  connectors: ConnectorResolver;
  environment: ExecutionEnvironment;
  timeoutMs: number;
  signal?: AbortSignal;
  idempotencyKey?: string;
  /** Side effects this run may perform; anything else is a policy failure before dispatch. */
  allowedSideEffects: SideEffect[];
  browser?: { factory: BrowserSessionFactory; targets: Record<string, BrowserTarget> };
  maxSteps?: number;
}

export interface TraceEntry {
  path: string;
  type: WorkflowStep["type"];
  ok: boolean;
  ms: number;
  detail?: Record<string, unknown>;
}

export interface RunResult {
  output: unknown;
  evidence: EvidenceItem[];
  trace: TraceEntry[];
  assertionFailed: boolean;
  error: { message: string; failureClass: import("@iae/shared-types").FailureClass } | null;
  writeDispatched: boolean;
  httpCalls: number;
  browserSteps: number;
  durationMs: number;
}

class ReturnSignal {
  constructor(readonly value: unknown) {}
}

/** Deterministic interpreter for the typed workflow DSL. */
export async function runWorkflow(wf: WorkflowDefinition, inputs: Record<string, unknown>, opts: RunOptions): Promise<RunResult> {
  const started = Date.now();
  const deadline = started + opts.timeoutMs;
  const ctx: Context = { input: inputs };
  const evidence: EvidenceItem[] = [];
  const trace: TraceEntry[] = [];
  const opCache = new Map<string, Map<string, ConnectorOperation>>();
  const sessions = new Map<string, BrowserSession>();
  let currentBrowser: string | null = null;
  let writeDispatched = false;
  let httpCalls = 0;
  let browserSteps = 0;
  let stepsRun = 0;
  let lastHttp: { status: number; body: unknown } | undefined;
  const remaining = () => {
    const r = deadline - Date.now();
    if (r <= 0) throw new StepFailure(`workflow exceeded timeout of ${opts.timeoutMs}ms`, "timeout");
    return r;
  };

  const operation = async (connectorId: string, opId: string) => {
    let ops = opCache.get(connectorId);
    if (!ops) {
      const c = await opts.connectors.get(connectorId);
      ops = new Map((await c.listOperations()).map((o) => [o.operationId, o]));
      opCache.set(connectorId, ops);
    }
    const op = ops.get(opId);
    if (!op) throw new StepFailure(`operation ${connectorId}.${opId} no longer exists`, "structural");
    return op;
  };

  const invoke = async (connectorId: string, opId: string, rawArgs: Record<string, unknown>, mustBeRead: boolean) => {
    const op = await operation(connectorId, opId);
    if (mustBeRead && op.sideEffect !== "read") throw new StepFailure("verification follow-up must be read-only", "policy");
    if (!opts.allowedSideEffects.includes(op.sideEffect)) {
      throw new StepFailure(`side effect '${op.sideEffect}' of ${opId} is not permitted in this run`, "policy");
    }
    const args = resolveValue(rawArgs, ctx) as Record<string, unknown>;
    const connector = await opts.connectors.get(connectorId);
    if (op.sideEffect !== "read") writeDispatched = true;
    httpCalls++;
    const res = await connector.invoke(opId, args, {
      timeoutMs: remaining(),
      environment: opts.environment,
      ...(opts.signal ? { signal: opts.signal } : {}),
      ...(opts.idempotencyKey ? { idempotencyKey: opts.idempotencyKey } : {}),
    });
    lastHttp = { status: res.statusCode, body: res.body };
    return { statusCode: res.statusCode, body: res.body, headers: res.headers, latencyMs: res.latencyMs };
  };

  const browserSession = async (): Promise<BrowserSession> => {
    if (!currentBrowser) throw new StepFailure("browser step before navigation", "structural");
    const s = sessions.get(currentBrowser);
    if (!s) throw new StepFailure("browser session missing", "structural");
    return s;
  };

  const exec = async (steps: WorkflowStep[], prefix: string): Promise<void> => {
    for (let i = 0; i < steps.length; i++) {
      const step = steps[i]!;
      const path = `${prefix}[${i}]`;
      if (++stepsRun > (opts.maxSteps ?? 500)) throw new StepFailure("step limit exceeded", "structural");
      if (opts.signal?.aborted) throw new StepFailure("execution cancelled", "timeout");
      remaining();
      const t0 = Date.now();
      const record = (ok: boolean, detail?: Record<string, unknown>) => trace.push({ path, type: step.type, ok, ms: Date.now() - t0, ...(detail ? { detail } : {}) });
      switch (step.type) {
        case "http_request": {
          const res = await invoke(step.connector, step.operation, step.arguments, false);
          ctx[step.saveAs] = res;
          record(true, { operation: step.operation, status: res.statusCode, latencyMs: res.latencyMs });
          break;
        }
        case "browser_navigate": {
          if (!opts.browser) throw new StepFailure("browser execution is not available in this runtime", "policy");
          const target = opts.browser.targets[step.connector];
          if (!target) throw new StepFailure(`no browser target configured for ${step.connector}`, "policy");
          let s = sessions.get(step.connector);
          if (!s) {
            s = await opts.browser.factory.open({ origin: target.origin, approvedSelectors: target.approvedSelectors, timeoutMs: Math.min(remaining(), 15_000) });
            sessions.set(step.connector, s);
          }
          currentBrowser = step.connector;
          const nav = await s.navigate(String(resolveValue(step.path, ctx)));
          browserSteps++;
          ctx.page = nav;
          record(nav.status !== null && nav.status < 400, { status: nav.status });
          if (nav.status !== null && nav.status >= 400) throw new StepFailure(`navigation returned ${nav.status}`, nav.status >= 500 ? "transient" : "structural");
          break;
        }
        case "browser_select": {
          const s = await browserSession();
          ctx[step.saveAs] = await s.select(step.selector, { ...(step.attribute ? { attribute: step.attribute } : {}), all: step.all });
          browserSteps++;
          record(true);
          break;
        }
        case "browser_fill": {
          const s = await browserSession();
          await s.fill(step.selector, String(resolveValue(step.value, ctx) ?? ""));
          browserSteps++;
          record(true);
          break;
        }
        case "browser_click": {
          const s = await browserSession();
          await s.click(step.selector);
          browserSteps++;
          record(true);
          break;
        }
        case "extract":
          ctx[step.saveAs] = getPath(ctx, step.from);
          record(true);
          break;
        case "assert": {
          const ok = evaluateCondition(step.condition, ctx);
          record(ok, { condition: step.condition });
          if (!ok) {
            throw new StepFailure(step.message ?? `assertion failed: ${step.condition}`, classifyHttpFailure(lastHttp?.status, lastHttp?.body), path);
          }
          break;
        }
        case "assert_schema": {
          const issues = validateSchemaLite(step.schema, getPath(ctx, step.target));
          record(issues.length === 0, issues.length ? { issues: issues.slice(0, 5) } : undefined);
          evidence.push({ type: "schema_validation", confirmed: issues.length === 0, details: issues.length ? { issues: issues.slice(0, 5) } : { target: step.target } });
          if (issues.length) throw new StepFailure(`schema assertion failed at ${issues[0]!.path}: ${issues[0]!.message}`, "structural", path);
          break;
        }
        case "verify_outcome": {
          let confirmed = false;
          const details: Record<string, unknown> = { method: step.method };
          if (step.method === "follow_up_request" && step.followUp) {
            ctx[step.followUp.saveAs] = await invoke(step.followUp.connector, step.followUp.operation, step.followUp.arguments, true);
            details.operation = step.followUp.operation;
          }
          if (step.method === "confirmation_id") {
            const id = step.confirmationRef ? getPath(ctx, step.confirmationRef) : undefined;
            confirmed = (typeof id === "string" && id.length > 0) || typeof id === "number";
            details.confirmationId = id ?? null;
          } else if (step.method === "schema_validation" && step.schema && step.target) {
            const issues = validateSchemaLite(step.schema, getPath(ctx, step.target));
            confirmed = issues.length === 0;
          } else if (step.condition) {
            confirmed = evaluateCondition(step.condition, ctx);
            details.condition = step.condition;
          }
          evidence.push({ type: step.method, confirmed, details });
          record(confirmed, details);
          break;
        }
        case "return":
          record(true);
          throw new ReturnSignal(resolveValue(step.value, ctx));
        case "branch": {
          const ok = evaluateCondition(step.condition, ctx);
          record(true, { condition: step.condition, taken: ok ? "then" : "else" });
          if (ok) await exec(step.then, `${path}.then`);
          else if (step.else) await exec(step.else, `${path}.else`);
          break;
        }
      }
    }
  };

  let output: unknown = undefined;
  let error: RunResult["error"] = null;
  let assertionFailed = false;
  try {
    await exec(wf.steps, "steps");
    error = { message: "workflow finished without returning a value", failureClass: "structural" };
  } catch (e) {
    if (e instanceof ReturnSignal) output = e.value;
    else {
      const c = classifyError(e);
      error = c;
      if (e instanceof StepFailure && e.stepIndex) assertionFailed = true;
    }
  } finally {
    await Promise.all([...sessions.values()].map((s) => s.close().catch(() => undefined)));
  }
  return { output, evidence, trace, assertionFailed, error, writeDispatched, httpCalls, browserSteps, durationMs: Date.now() - started };
}
