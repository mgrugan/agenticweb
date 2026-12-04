import {
  validateSchemaLite,
  type ExecutionEnvironment,
  type ExecutionRequest,
  type ExecutionResultDTO,
  type ExecutionStatus,
  type ExecutionStrategy,
  type SideEffect,
} from "@iae/shared-types";
import type { BrowserSessionFactory, ConnectorResolver } from "@iae/integrations";
import type { ModelProvider } from "@iae/model-provider";
import { evaluatePermissions, RateLimiterRegistry, requiresHumanApproval } from "@iae/policy-engine";
import { selectRoute, wilsonInterval, type StrategyEstimate } from "@iae/optimization-engine";
import { primaryOperation, validateWorkflow } from "@iae/workflow-compiler";
import { buildReceipt, verifyOutcome, type EvidenceItem } from "@iae/verification-engine";
import { exploreAndExecute } from "./ai-explorer.js";
import { RETRYABLE } from "./failures.js";
import { runWorkflow } from "./interpreter.js";
import type { ExecutionStore, Principal, RepairScheduler, ResolvedAction } from "./ports.js";

export class ExecutionError extends Error {
  constructor(
    readonly httpStatus: number,
    readonly code: string,
    message: string,
    readonly details?: unknown,
  ) {
    super(message);
    this.name = "ExecutionError";
  }
}

export interface ExecutionConfig {
  /** Infrastructure cost per HTTP call of compiled execution (configured estimate, USD). */
  computeCostPerCallUsd: number;
  /** Infrastructure cost per browser step (USD). */
  computeCostPerBrowserStepUsd: number;
  defaultTimeoutMs: number;
  /** λ in Utility = P·V − C − λ·latency(s) */
  latencyWeightPerSecond: number;
  maxAttempts: number;
  baseBackoffMs: number;
  /** Allow AI-assisted exploration as an execution strategy (read-only only). */
  allowAiExploration: boolean;
  humanEscalationCostUsd: number;
}

export const DEFAULT_EXECUTION_CONFIG: ExecutionConfig = {
  computeCostPerCallUsd: 0.0002,
  computeCostPerBrowserStepUsd: 0.001,
  defaultTimeoutMs: 10_000,
  latencyWeightPerSecond: 0.001,
  maxAttempts: 3,
  baseBackoffMs: 100,
  allowAiExploration: true,
  humanEscalationCostUsd: 2,
};

export interface ExecutionDeps {
  store: ExecutionStore;
  connectorsFor: (orgId: string, action: ResolvedAction) => Promise<ConnectorResolver>;
  provider?: ModelProvider;
  browserFactory?: BrowserSessionFactory;
  repair?: RepairScheduler;
  config?: Partial<ExecutionConfig>;
  rateLimiter?: RateLimiterRegistry;
  source?: string;
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

export class ExecutionService {
  private readonly cfg: ExecutionConfig;
  private readonly limiter: RateLimiterRegistry;
  constructor(private readonly deps: ExecutionDeps) {
    this.cfg = { ...DEFAULT_EXECUTION_CONFIG, ...deps.config };
    this.limiter = deps.rateLimiter ?? new RateLimiterRegistry();
  }

  /** Build utility estimates for each strategy. Authorisation/eligibility is a hard `permitted` flag. */
  estimateStrategies(action: ResolvedAction, environment: ExecutionEnvironment): StrategyEstimate<ExecutionStrategy>[] {
    const wf = action.workflow;
    const validation = wf ? validateWorkflow(wf.definition) : null;
    const usesBrowser = validation?.usesBrowser ?? false;
    const workflowUsable = !!wf && wf.status === "active" && ["active", "degraded"].includes(action.status);
    const pFrom = (s: ExecutionStrategy, prior: number) => {
      const st = action.stats[s];
      if (!st || st.total === 0) return prior;
      // Wilson centre is shrunk towards 0.5 for small samples — conservative.
      return wilsonInterval(st.successes, st.total)!.center;
    };
    const lat = (s: ExecutionStrategy, d: number) => action.stats[s]?.avgLatencyMs ?? d;
    const httpSteps = wf ? JSON.stringify(wf.definition.steps).split('"type":"http_request"').length - 1 + (JSON.stringify(wf.definition.steps).match(/"followUp"/g)?.length ?? 0) : 0;
    const primary = wf ? primaryOperation(wf.definition) : null;
    const simpleRead = !!wf && action.sideEffect === "read" && httpSteps === 1 && !usesBrowser;
    const value = action.valueEstimateUsd;
    const est: StrategyEstimate<ExecutionStrategy>[] = [
      {
        strategy: "cached_workflow",
        pSuccess: pFrom("cached_workflow", 0.6),
        valueUsd: value,
        costUsd: Math.max(1, httpSteps) * this.cfg.computeCostPerCallUsd,
        latencyMs: lat("cached_workflow", 300),
        permitted: workflowUsable && !usesBrowser,
        ...(workflowUsable ? {} : { reason: "no active workflow" }),
      },
      {
        strategy: "direct_api",
        pSuccess: pFrom("direct_api", 0.55),
        valueUsd: value,
        costUsd: this.cfg.computeCostPerCallUsd,
        latencyMs: lat("direct_api", 250),
        permitted: workflowUsable && simpleRead && !!primary,
        reason: "single read operation with schema verification",
      },
      {
        strategy: "browser_workflow",
        pSuccess: pFrom("browser_workflow", 0.5),
        valueUsd: value,
        costUsd: this.cfg.computeCostPerBrowserStepUsd * 5,
        latencyMs: lat("browser_workflow", 2500),
        permitted: workflowUsable && usesBrowser && !!this.deps.browserFactory,
      },
      {
        strategy: "mcp_tool",
        pSuccess: 0,
        valueUsd: value,
        costUsd: 0,
        latencyMs: 0,
        permitted: false,
        reason: "no MCP client connector configured for this service (extension interface)",
      },
      {
        strategy: "ai_exploration",
        pSuccess: pFrom("ai_exploration", 0.5),
        valueUsd: value,
        costUsd: action.rawAgentCostUsd,
        latencyMs: lat("ai_exploration", 4000),
        permitted: this.cfg.allowAiExploration && !!this.deps.provider && action.sideEffect === "read",
        reason: action.sideEffect === "read" ? "model-planned read-only execution" : "AI exploration never performs writes",
      },
      {
        strategy: "human_escalation",
        pSuccess: 0.95,
        valueUsd: value,
        costUsd: this.cfg.humanEscalationCostUsd,
        latencyMs: 3_600_000,
        permitted: true,
      },
    ];
    void environment;
    return est;
  }

  async execute(principal: Principal, req: ExecutionRequest): Promise<ExecutionResultDTO> {
    const { store } = this.deps;
    if (!principal.scopes.includes("actions:execute") && !principal.scopes.includes("admin")) {
      throw new ExecutionError(403, "INSUFFICIENT_SCOPE", "API key lacks the actions:execute scope");
    }
    if (req.idempotencyKey) {
      const existing = await store.findByIdempotencyKey(principal.orgId, principal.agentId, req.idempotencyKey);
      if (existing) {
        if (existing.execution.actionKey !== req.action && existing.execution.actionId !== req.action) {
          throw new ExecutionError(409, "IDEMPOTENCY_CONFLICT", "idempotency key was already used for a different action");
        }
        return existing;
      }
    }
    const action = await store.resolveAction(principal.orgId, req.action, req.service);
    if (!action) throw new ExecutionError(404, "ACTION_NOT_FOUND", `action ${req.action} not found`);
    if (!action.service.authorized) throw new ExecutionError(403, "SERVICE_NOT_AUTHORIZED", "service is not authorised for execution");

    const inputIssues = validateSchemaLite(action.inputSchema, req.inputs);
    if (inputIssues.length) throw new ExecutionError(400, "INVALID_INPUT", "inputs do not match the action input schema", inputIssues);

    const environment: ExecutionEnvironment = req.constraints.environment ?? (action.service.sandbox ? "sandbox" : "production");
    if (environment === "production" && action.service.sandbox && action.sideEffect !== "read") {
      // sandbox-only services cannot be used for production writes
      throw new ExecutionError(400, "ENVIRONMENT_MISMATCH", "service is registered as sandbox-only");
    }

    // ---- authorisation (hard constraint) ----
    const grants = await store.getGrants(principal.orgId, principal.agentId);
    const decision = evaluatePermissions(grants, { agentId: principal.agentId, actionKey: action.key, environment });
    if (decision.effect === "deny") {
      await store.audit(principal.orgId, principal.actor, "execution.denied", action.key, "denied", { reason: decision.reason });
      throw new ExecutionError(403, "PERMISSION_DENIED", decision.reason);
    }
    const needsApproval = decision.effect === "require_approval" || requiresHumanApproval(action.sideEffect, environment);
    let approved = false;
    if (needsApproval && req.approvalId) approved = await store.consumeApproval(principal.orgId, req.approvalId, action.id);
    const workflowId = action.workflow?.id ?? null;
    const workflowVersion = action.workflow?.version ?? null;
    const provenance = this.deps.provider?.provenance === "deterministic" ? "deterministic" : "live";

    if (needsApproval && !approved) {
      const executionId = await store.createExecution({
        orgId: principal.orgId,
        agentId: principal.agentId,
        actionId: action.id,
        workflowVersionId: workflowId,
        workflowVersion,
        strategy: "human_escalation",
        environment,
        inputs: req.inputs,
        estimatedCostUsd: 0,
        idempotencyKey: req.idempotencyKey ?? null,
        source: this.deps.source ?? "api",
        provenance: "live",
        status: "APPROVAL_REQUIRED",
      });
      const reason = decision.effect === "require_approval" ? decision.reason : `${action.sideEffect} operation in ${environment} requires human approval`;
      const approvalId = await store.createApproval({ orgId: principal.orgId, actionId: action.id, agentId: principal.agentId, executionId, reason, request: req });
      await store.completeExecution(executionId, principal.orgId, {
        status: "APPROVAL_REQUIRED",
        output: { approvalId, reason },
        costUsd: 0,
        durationMs: 0,
        attempts: 0,
        modelCalls: 0,
        failureClass: "policy",
        error: reason,
        receipt: null,
        evidence: [],
      });
      await store.audit(principal.orgId, principal.actor, "execution.approval_required", action.key, "pending", { approvalId, executionId });
      return (await store.loadExecution(principal.orgId, executionId))!;
    }

    // ---- route selection ----
    let estimates = this.estimateStrategies(action, environment);
    if (req.constraints.strategy) estimates = estimates.map((e) => (e.strategy === req.constraints.strategy ? e : { ...e, permitted: false }));
    // Human escalation is only selected explicitly or when it is the sole permitted option.
    const automated = estimates.filter((e) => e.permitted && e.strategy !== "human_escalation");
    // Escalating to a human puts work on an operator's desk, so only admin keys may ask for it.
    const mayEscalate = principal.scopes.includes("admin");
    if (!mayEscalate || (automated.length > 0 && req.constraints.strategy !== "human_escalation")) {
      estimates = estimates.map((e) => (e.strategy === "human_escalation" ? { ...e, permitted: false } : e));
    }
    const route = selectRoute(estimates, req.constraints.latencyWeight ?? this.cfg.latencyWeightPerSecond, req.constraints.maxCost);
    const chosen = route.selected;
    const strategy: ExecutionStrategy = chosen?.strategy ?? req.constraints.strategy ?? "cached_workflow";
    const estimatedCost = chosen?.costUsd ?? 0;

    const executionId = await store.createExecution({
      orgId: principal.orgId,
      agentId: principal.agentId,
      actionId: action.id,
      workflowVersionId: strategy === "ai_exploration" ? null : workflowId,
      workflowVersion: strategy === "ai_exploration" ? null : workflowVersion,
      strategy,
      environment,
      inputs: req.inputs,
      estimatedCostUsd: estimatedCost,
      idempotencyKey: req.idempotencyKey ?? null,
      source: this.deps.source ?? "api",
      provenance: strategy === "ai_exploration" ? provenance : "live",
      status: chosen ? "RUNNING" : "FAILED",
    });

    if (!chosen) {
      const why = req.constraints.maxCost !== undefined ? `no permitted strategy within maxCost $${req.constraints.maxCost}` : "no permitted execution strategy";
      await store.completeExecution(executionId, principal.orgId, {
        status: "FAILED",
        output: { ranked: route.ranked.map((r) => ({ strategy: r.strategy, permitted: r.permitted, costUsd: r.costUsd, utility: r.utility, reason: r.reason })) },
        costUsd: 0,
        durationMs: 0,
        attempts: 0,
        modelCalls: 0,
        failureClass: req.constraints.maxCost !== undefined ? "budget" : "policy",
        error: why,
        receipt: null,
        evidence: [],
      });
      return (await store.loadExecution(principal.orgId, executionId))!;
    }

    if (strategy === "human_escalation") {
      const approvalId = await store.createApproval({ orgId: principal.orgId, actionId: action.id, agentId: principal.agentId, executionId, reason: "escalated to a human operator", request: req });
      await store.completeExecution(executionId, principal.orgId, { status: "APPROVAL_REQUIRED", output: { approvalId }, costUsd: 0, durationMs: 0, attempts: 0, modelCalls: 0, failureClass: null, error: null, receipt: null, evidence: [] });
      return (await store.loadExecution(principal.orgId, executionId))!;
    }

    if (!this.limiter.take(`${principal.orgId}:${action.service.id}`, action.service.rateLimitPerMinute)) {
      await store.completeExecution(executionId, principal.orgId, { status: "FAILED", output: null, costUsd: 0, durationMs: 0, attempts: 0, modelCalls: 0, failureClass: "rate_limited", error: "service rate limit exceeded", receipt: null, evidence: [] });
      return (await store.loadExecution(principal.orgId, executionId))!;
    }

    // ---- execute with bounded retries ----
    const timeoutMs = req.constraints.timeoutMs ?? this.cfg.defaultTimeoutMs;
    const started = Date.now();
    const connectors = await this.deps.connectorsFor(principal.orgId, action);
    const maxAttempts = this.maxAttemptsFor(action.sideEffect, !!req.idempotencyKey);
    let attempts = 0;
    let costUsd = 0;
    let modelCalls = 0;
    let usage: { provider: string; model: string; tokensIn: number; tokensOut: number; costUsd: number; provenance: "live" | "deterministic" } | null = null;
    let output: unknown = null;
    let evidence: EvidenceItem[] = [];
    let error: { message: string; failureClass: import("@iae/shared-types").FailureClass } | null = null;
    let assertionFailed = false;
    let writeDispatched = false;

    while (attempts < maxAttempts) {
      attempts++;
      const remaining = timeoutMs - (Date.now() - started);
      if (remaining <= 0) {
        error = { message: `timeout of ${timeoutMs}ms exceeded`, failureClass: "timeout" };
        break;
      }
      if (strategy === "ai_exploration") {
        const r = await exploreAndExecute({
          provider: this.deps.provider!,
          connectors,
          connectorId: action.service.slug,
          actionKey: action.key,
          description: action.description,
          inputs: req.inputs,
          outputSchema: action.outputSchema,
          environment,
          timeoutMs: remaining,
        });
        modelCalls += r.modelCalls;
        costUsd += r.modelCostUsd + r.httpCalls * this.cfg.computeCostPerCallUsd;
        const prev = usage as { tokensIn: number; tokensOut: number; costUsd: number } | null;
        usage = {
          provider: this.deps.provider!.id,
          model: this.deps.provider!.model,
          tokensIn: (prev?.tokensIn ?? 0) + r.tokensIn,
          tokensOut: (prev?.tokensOut ?? 0) + r.tokensOut,
          costUsd: (prev?.costUsd ?? 0) + r.modelCostUsd,
          provenance: this.deps.provider!.provenance,
        };
        output = r.output;
        evidence = r.evidence;
        error = r.error;
        assertionFailed = false;
      } else {
        let wf = action.workflow!.definition;
        if (strategy === "direct_api") {
          // Direct API: call the primary operation and verify via the output schema, skipping intermediate workflow logic.
          const p = primaryOperation(wf)!;
          wf = {
            ...wf,
            steps: [
              { type: "http_request", connector: p.connector, operation: p.operation, arguments: p.arguments, saveAs: "response" },
              { type: "verify_outcome", method: "provider_response", condition: "response.statusCode >= 200 && response.statusCode < 300" },
              { type: "return", value: wf.steps.find((s) => s.type === "return")?.type === "return" ? (wf.steps.find((s) => s.type === "return") as { value: unknown }).value : "$response.body" },
            ],
          };
        }
        const r = await runWorkflow(wf, req.inputs, {
          connectors,
          environment,
          timeoutMs: remaining,
          allowedSideEffects: allowedFor(action.sideEffect),
          ...(req.idempotencyKey ? { idempotencyKey: req.idempotencyKey } : {}),
          ...(this.deps.browserFactory
            ? { browser: { factory: this.deps.browserFactory, targets: { [action.service.slug]: { origin: action.service.baseUrl, approvedSelectors: action.service.approvedSelectors } } } }
            : {}),
        });
        costUsd += r.httpCalls * this.cfg.computeCostPerCallUsd + r.browserSteps * this.cfg.computeCostPerBrowserStepUsd;
        output = r.output;
        evidence = r.evidence;
        error = r.error;
        assertionFailed = r.assertionFailed;
        writeDispatched = writeDispatched || r.writeDispatched;
      }
      if (!error) break;
      const retryable = RETRYABLE.includes(error.failureClass);
      // Never retry a write whose outcome is uncertain.
      const uncertainWrite = writeDispatched && action.sideEffect !== "read";
      if (!retryable || uncertainWrite || attempts >= maxAttempts) break;
      const backoff = Math.min(this.cfg.baseBackoffMs * 2 ** (attempts - 1) * (0.5 + Math.random()), Math.max(0, timeoutMs - (Date.now() - started) - 50));
      if (backoff <= 0) break;
      await sleep(backoff);
    }

    const verification = verifyOutcome({
      sideEffect: action.sideEffect,
      evidence,
      output,
      outputSchema: action.outputSchema,
      assertionFailed,
      error,
      writeDispatched,
    });
    const status: ExecutionStatus = verification.status;
    const durationMs = Date.now() - started;
    const receipt = buildReceipt({
      executionId,
      actionId: action.id,
      actionKey: action.key,
      workflowVersion: strategy === "ai_exploration" ? null : workflowVersion,
      status,
      strategy,
      environment,
      executionCost: round6(costUsd),
      estimatedCost: round6(estimatedCost),
      durationMs,
      attempts,
      modelCalls,
      evidence: verification.evidence,
      failureClass: verification.failureClass,
      error: status === "VERIFIED_SUCCESS" ? null : verification.reason,
      idempotencyKey: req.idempotencyKey ?? null,
      issuedAt: new Date().toISOString(),
    });
    await store.completeExecution(executionId, principal.orgId, {
      status,
      output: status === "VERIFIED_SUCCESS" || status === "UNKNOWN" ? output : null,
      costUsd: round6(costUsd),
      durationMs,
      attempts,
      modelCalls,
      failureClass: verification.failureClass,
      error: status === "VERIFIED_SUCCESS" ? null : verification.reason,
      receipt,
      evidence: verification.evidence,
      usage,
    });
    // Failures only move an action's health when they come from a trusted caller (an admin key or a system job).
    // Anyone holding a public key can send inputs a site rejects (an unknown postcode, say), and that must not
    // be able to degrade or disable an action for everyone. Verified successes always count.
    const trustedCaller = principal.scopes.includes("admin") || principal.actor.startsWith("system:");
    const outcome = !trustedCaller && status !== "VERIFIED_SUCCESS"
      ? { disabled: false, reason: null }
      : await store.recordOutcome({
      orgId: principal.orgId,
      actionId: action.id,
      workflowVersionId: strategy === "ai_exploration" ? null : workflowId,
      strategy,
      environment,
      status,
      failureClass: verification.failureClass,
    });
    if (outcome.disabled) {
      await store.audit(principal.orgId, "system", "workflow.disabled", action.key, "disabled", { reason: outcome.reason, workflowVersion });
      await this.deps.repair?.scheduleRepair(principal.orgId, action.id, outcome.reason ?? "repeated failures");
    }
    await store.audit(principal.orgId, principal.actor, "execution.completed", action.key, status, { executionId, strategy, environment, costUsd: round6(costUsd) });
    return (await store.loadExecution(principal.orgId, executionId))!;
  }

  private maxAttemptsFor(sideEffect: SideEffect, hasIdempotencyKey: boolean): number {
    if (sideEffect === "read") return this.cfg.maxAttempts;
    if (sideEffect === "write_reversible" && hasIdempotencyKey) return Math.min(2, this.cfg.maxAttempts);
    return 1; // irreversible writes are never retried automatically
  }
}

function allowedFor(sideEffect: SideEffect): SideEffect[] {
  if (sideEffect === "read") return ["read"];
  if (sideEffect === "write_reversible") return ["read", "write_reversible"];
  return ["read", "write_reversible", "write_irreversible"];
}

function round6(n: number): number {
  return Math.round(n * 1e6) / 1e6;
}
