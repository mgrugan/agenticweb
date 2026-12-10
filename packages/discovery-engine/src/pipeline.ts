import { type DataProvenance, type DiscoveryStage, type EvidenceType, type InputFieldSpec, type SchemaLite, type WorkflowDefinition } from "@iae/shared-types";
import { allocateDiscovery, DEFAULT_PRIORITY_PARAMS, discoveryPriority, promotionDecision } from "@iae/optimization-engine";
import {
  BudgetExceededError,
  BudgetTracker,
  checkUrl,
  discoveryExecutionAllowed,
  guardedFetch,
  UNTRUSTED_DATA_SYSTEM_NOTICE,
  wrapUntrusted,
  type NetworkPolicy,
} from "@iae/policy-engine";
import {
  isSkillSpec,
  inspectForms,
  RestConnector,
  StaticConnectorResolver,
  type BrowserSessionFactory,
  type Connector,
  type ConnectorOperation,
  type InspectedForm,
} from "@iae/integrations";
import { compileExplorationPath, hashWorkflow, inputSchemaFromSpecs, validateWorkflow, type ConnectorCatalog, type ExplorationPath } from "@iae/workflow-compiler";
import { runWorkflow } from "@iae/execution-engine";
import { verifyOutcome } from "@iae/verification-engine";
import { UsageMeter, type ModelProvider } from "@iae/model-provider";
import { GeneratedWorkflowZ, IdentifiedActionsZ, type GeneratedWorkflow, type IdentifiedAction } from "./schemas.js";
import { mapPool } from "./pool.js";
import type { DiscoveryServiceRecord, DiscoveryStore, ValidationRun } from "./ports.js";

export interface DiscoveryDeps {
  store: DiscoveryStore;
  provider: ModelProvider;
  /** Operator-controlled private host allowlist (e.g. local deterministic test services). */
  privateHostAllowlist: string[];
  credentialHeaders: (service: DiscoveryServiceRecord) => Promise<Record<string, string>>;
  browserFactory?: BrowserSessionFactory;
  globalDailyBudgetUsd: number;
  computeCostPerCallUsd: number;
  workerId?: string;
  now?: () => Date;
}

export class DiscoveryCancelled extends Error {
  constructor() {
    super("discovery job cancelled");
  }
}

const STAGE_PROGRESS: Record<DiscoveryStage, number> = { authorize: 0.02, inspect: 0.1, identify: 0.2, describe: 0.3, generate: 0.45, test: 0.65, verify: 0.85, publish: 0.95, done: 1 };

function parseArgValue(v: string): unknown {
  if (v.startsWith("$")) return v;
  try {
    return JSON.parse(v);
  } catch {
    return v;
  }
}

function demandHeuristic(key: string): number {
  const verb = key.split(".").pop() ?? "";
  if (/^(track|search|list|get|check)$/.test(verb)) return 40;
  if (/^(create|initiate|pause|resume|share)$/.test(verb)) return 15;
  return 5;
}

export interface DiscoveryOutcome {
  status: "completed" | "failed" | "cancelled" | "budget_exceeded";
  published: number;
  verified: number;
  rejected: number;
  costUsd: number;
}

/** Run one discovery job end-to-end. Safe to call from any stateless worker that holds the job lease. */
export async function runDiscoveryJob(jobId: string, deps: DiscoveryDeps): Promise<DiscoveryOutcome> {
  const { store } = deps;
  const loaded = await store.loadJob(jobId);
  if (!loaded) throw new Error(`discovery job ${jobId} not found`);
  const { job, service } = loaded;
  const cfg = job.config;
  const provenance: DataProvenance = deps.provider.provenance === "deterministic" ? "deterministic" : "live";
  const spentToday = await store.spentTodayUsd(job.orgId);
  const budget = new BudgetTracker(Math.min(cfg.maxComputeBudgetUsd, Math.max(0, deps.globalDailyBudgetUsd - spentToday)));
  const meter = new UsageMeter(deps.provider, async (u) => {
    await store.recordUsage({ orgId: job.orgId, jobId, provider: u.provider, model: u.model, purpose: u.purpose, tokensIn: u.inputTokens, tokensOut: u.outputTokens, costUsd: u.costUsd, provenance });
  });
  let computeSpend = 0;
  let cancelled = false;
  const counters = { found: 0, verified: 0, rejected: 0, published: 0 };
  const log = (level: "info" | "warn" | "error", message: string) => store.updateJob(jobId, {}, { level, message });
  const stage = async (s: DiscoveryStage, message?: string) => {
    await store.updateJob(
      jobId,
      { stage: s, progress: STAGE_PROGRESS[s], tokensIn: meter.inputTokens, tokensOut: meter.outputTokens, modelCalls: meter.calls, costUsd: meter.costUsd + computeSpend },
      message ? { level: "info", message } : undefined,
    );
  };
  const checkCancel = async () => {
    if (cancelled || (await store.isCancelRequested(jobId))) {
      cancelled = true;
      throw new DiscoveryCancelled();
    }
  };
  const callModel = async <T>(req: Parameters<ModelProvider["generateStructured"]>[0] & { schema: import("zod").ZodType<T> }) => {
    const settle = budget.reserve(deps.provider.estimateCost(req.system.length + req.prompt.length, req.maxTokens ?? 4000));
    try {
      const res = await meter.generateStructured(req);
      settle(res.costUsd);
      return res.data;
    } catch (e) {
      settle(0);
      throw e;
    }
  };

  await store.updateJob(jobId, { status: "running", startedAt: new Date(), provider: deps.provider.id, model: cfg.model ?? deps.provider.model }, { level: "info", message: `worker ${deps.workerId ?? "local"} started job (provider=${deps.provider.id}, mode=${cfg.mode}, budget=$${budget.limitUsd.toFixed(4)})` });

  try {
    /* 1. AUTHORIZE ------------------------------------------------------- */
    await stage("authorize", "validating authorisation and network policy");
    if (!service.authorized) throw new Error(`service ${service.slug} is not explicitly authorised for discovery`);
    if (budget.limitUsd <= 0) throw new BudgetExceededError("global daily compute budget exhausted", deps.globalDailyBudgetUsd, spentToday);
    const policy: NetworkPolicy = { allowedDomains: service.allowedDomains, privateHostAllowlist: deps.privateHostAllowlist };
    const targetType = cfg.target?.type ?? service.targetType;
    const targetUrl = cfg.target?.url ?? (targetType === "website" ? service.baseUrl : service.specUrl);
    if (!targetUrl) throw new Error("no discovery target URL configured");
    // `skill:<slug>` descriptions are read from the repository's skill library, not the network.
    for (const u of [targetUrl, service.baseUrl].filter((u) => !isSkillSpec(u))) {
      const check = await checkUrl(u, policy);
      if (!check.allowed) throw new Error(`network policy rejected ${u}: ${check.reason}`);
    }
    await checkCancel();

    /* 2. INSPECT --------------------------------------------------------- */
    await stage("inspect", `inspecting ${targetType} target`);
    const credentialHeaders = () => deps.credentialHeaders(service);
    let connector: Connector | null = null;
    let operations: ConnectorOperation[] = [];
    let forms: InspectedForm[] = [];
    if (targetType === "openapi") {
      connector = await RestConnector.fromSpecUrl({ id: service.slug, baseUrl: service.baseUrl, policy, specUrl: targetUrl, credentialHeaders });
      operations = await connector.listOperations();
      if (cfg.depth >= 2 && service.specUrl && targetUrl !== service.specUrl) {
        await log("info", "depth ≥ 2: also inspecting registered specification");
      }
    } else if (targetType === "website") {
      const res = await guardedFetch(targetUrl, policy, { timeoutMs: 10_000 });
      if (res.status !== 200) throw new Error(`website returned ${res.status}`);
      forms = inspectForms(res.text, new URL(res.url).pathname);
      if (service.specUrl && cfg.depth >= 2) {
        connector = await RestConnector.fromSpecUrl({ id: service.slug, baseUrl: service.baseUrl, policy, specUrl: service.specUrl, credentialHeaders });
        operations = await connector.listOperations();
      }
    } else {
      throw new Error("MCP-server discovery is defined by the McpClientConnectorFactory extension interface and is not implemented in this MVP");
    }
    if (!connector) connector = new RestConnector({ id: service.slug, baseUrl: service.baseUrl, policy, operations: [], credentialHeaders });
    await log("info", `found ${operations.length} operations and ${forms.length} annotated forms`);
    const catalog: ConnectorCatalog = {
      [service.slug]: {
        operations: Object.fromEntries(operations.map((o) => [o.operationId, { sideEffect: o.sideEffect, parameters: o.parameters.map((p) => ({ name: p.name, required: p.required })) }])),
        browser: { approvedSelectors: service.approvedSelectors },
      },
    };
    await checkCancel();

    /* 3. IDENTIFY -------------------------------------------------------- */
    await stage("identify", "identifying candidate actions");
    const restrictToKeys = cfg.reason === "repair" && cfg.repairOfActionId ? await repairKeys(store, job.orgId, cfg.repairOfActionId) : null;
    const identified = await callModel({
      purpose: "discovery.identify",
      task: { kind: "identify_actions", input: { service: { slug: service.slug, category: service.category, name: service.name }, operations, forms, restrictToKeys } },
      system: `You identify discrete, executable capabilities exposed by a service for autonomous AI agents. Action keys are '<category>.<resource>.<verb>' in lower snake case and must start with '${service.category}.'. ${UNTRUSTED_DATA_SYSTEM_NOTICE}`,
      prompt: [
        `Service: ${service.name} (category: ${service.category})`,
        restrictToKeys ? `Only propose replacements for these action keys: ${restrictToKeys.join(", ")}` : `Propose up to ${cfg.maxCandidates} actions.`,
        wrapUntrusted("openapi-operations", JSON.stringify(operations.map((o) => ({ operationId: o.operationId, method: o.method, path: o.path, summary: o.summary, description: o.description, tags: o.tags, sideEffect: o.sideEffect })))),
        wrapUntrusted("website-forms", JSON.stringify(forms)),
      ].join("\n\n"),
      schema: IdentifiedActionsZ,
      maxTokens: 8000,
    });
    // Sanitise model output: valid keys, known operations, never under-state side effects.
    const rank = { read: 0, write_reversible: 1, write_irreversible: 2 } as const;
    const candidates: IdentifiedAction[] = [];
    for (const a of identified.actions) {
      if (!/^[a-z][a-z0-9_]*(\.[a-z][a-z0-9_]*){2}$/.test(a.actionKey) || !a.actionKey.startsWith(`${service.category}.`)) continue;
      if (restrictToKeys && !restrictToKeys.includes(a.actionKey)) continue;
      const ops = a.operationIds.map((id) => operations.find((o) => o.operationId === id));
      if (ops.some((o) => !o)) continue;
      if (!a.formAction && ops.length === 0) continue;
      if (a.formAction && !forms.some((f) => f.action === a.formAction)) continue;
      const actual = ops.reduce<keyof typeof rank>((m, o) => (rank[o!.sideEffect] > rank[m] ? o!.sideEffect : m), "read");
      candidates.push({ ...a, sideEffect: rank[actual] > rank[a.sideEffect] ? actual : a.sideEffect });
    }
    // Prioritise with H(a) under budget.
    const estimates = await store.actionEstimates(job.orgId, candidates.map((c) => c.actionKey));
    const perCandidateCost = deps.provider.estimateCost(6000, 3000) + cfg.minValidation.minSamples * 2 * deps.computeCostPerCallUsd;
    const allocation = allocateDiscovery(
      candidates.map((c) => ({
        item: c,
        authorized: service.authorized,
        bucket: service.slug,
        priority: {
          demand: estimates[c.actionKey]?.demand ?? demandHeuristic(c.actionKey),
          deltaP: Math.min(1, Math.max(0, 0.95 - (estimates[c.actionKey]?.currentSuccess ?? 0.6))) || DEFAULT_PRIORITY_PARAMS.defaultDeltaP,
          value: estimates[c.actionKey]?.value ?? DEFAULT_PRIORITY_PARAMS.defaultValueUsd,
          discoveryCost: perCandidateCost,
          maintenanceCost: DEFAULT_PRIORITY_PARAMS.defaultMaintenanceCostUsd,
        },
      })),
      { budgetUsd: budget.remainingUsd, maxItems: cfg.maxCandidates, defaultMaxPerBucket: cfg.maxCandidates },
    );
    for (const s of allocation.skipped) await log("warn", `skipped ${s.item.actionKey}: ${s.reason}`);
    const selected = allocation.selected;
    counters.found = selected.length;
    await store.updateJob(jobId, { candidatesFound: counters.found }, { level: "info", message: `${candidates.length} candidates identified, ${selected.length} allocated by priority H(a)` });
    await checkCancel();

    /* 4-5. DESCRIBE + GENERATE ------------------------------------------ */
    await stage("generate", `generating workflows with ${cfg.parallelWorkers} parallel explorers`);
    type Compiled = { candidateId: string; cand: IdentifiedAction; score: number; workflow: WorkflowDefinition; hash: string; testInputs: Array<Record<string, unknown>>; usesBrowser: boolean; verification: EvidenceType };
    const compiled: Compiled[] = [];
    const stopFlag = () => cancelled;
    await mapPool(
      selected,
      cfg.parallelWorkers,
      async ({ item: cand, score }) => {
        const candidateId = await store.saveCandidate(job.orgId, jobId, {
          actionKey: cand.actionKey,
          name: cand.name,
          description: cand.description,
          status: "proposed",
          sideEffect: cand.sideEffect,
          workflow: null,
          validation: { attempts: 0, successes: 0, wilsonLower: null, issues: [] },
          rejectionReason: null,
          priorityScore: score,
          costUsd: 0,
        });
        const reject = async (reason: string, issues: string[] = []) => {
          counters.rejected++;
          await store.updateCandidate(candidateId, { status: "rejected", rejectionReason: reason, validation: { attempts: 0, successes: 0, wilsonLower: null, issues } });
          await store.updateJob(jobId, { candidatesRejected: counters.rejected }, { level: "warn", message: `rejected ${cand.actionKey}: ${reason}` });
        };
        try {
          if (await store.isCancelRequested(jobId)) {
            cancelled = true;
            return;
          }
          const relevantOps = operations.filter((o) => cand.operationIds.includes(o.operationId) || operations.some((x) => cand.operationIds.includes(x.operationId) && x.verifyWith?.operationId === o.operationId));
          const gen = await callModel({
            purpose: "discovery.generate",
            task: { kind: "generate_workflow", input: { connectorId: service.slug, candidate: cand, operations: relevantOps, forms } },
            system: `You compile a capability into a deterministic workflow using only the listed operations. Reference inputs as "$input.<name>" and the last response as "$response.body...". Verification must rely on observable evidence. ${UNTRUSTED_DATA_SYSTEM_NOTICE}`,
            prompt: [`Capability: ${cand.actionKey} — ${cand.description}`, wrapUntrusted("operations", JSON.stringify(relevantOps)), wrapUntrusted("forms", JSON.stringify(forms.filter((f) => f.action === cand.formAction)))].join("\n\n"),
            schema: GeneratedWorkflowZ,
            maxTokens: 6000,
          });
          const built = buildWorkflow(cand, gen, relevantOps, service.slug, catalog);
          if (!built.ok) return reject("workflow failed compilation", built.issues);
          compiled.push({ candidateId, cand, score, workflow: built.workflow, hash: built.hash, testInputs: built.testInputs, usesBrowser: built.usesBrowser, verification: built.verification });
          await store.updateCandidate(candidateId, { status: "compiled", workflow: built.workflow });
        } catch (e) {
          if (e instanceof BudgetExceededError) throw e;
          await reject(`generation failed: ${(e as Error).message}`);
        }
      },
      stopFlag,
    );
    await checkCancel();

    /* 6-7. TEST + VERIFY ------------------------------------------------- */
    await stage("test", `validating ${compiled.length} workflows in ${cfg.mode} mode`);
    const resolver = new StaticConnectorResolver(new Map([[service.slug, connector]]));
    const verifiedList: Array<Compiled & { runs: ValidationRun[] }> = [];
    await mapPool(
      compiled,
      cfg.parallelWorkers,
      async (c) => {
        const allowed = discoveryExecutionAllowed(c.cand.sideEffect, cfg.mode, service.sandbox);
        if (!allowed.allowed) {
          const awaiting = c.cand.sideEffect === "write_irreversible";
          if (!awaiting) counters.rejected++;
          await store.updateCandidate(c.candidateId, { status: awaiting ? "awaiting_approval" : "rejected", rejectionReason: allowed.reason });
          await store.updateJob(jobId, { candidatesRejected: counters.rejected }, { level: "warn", message: `${c.cand.actionKey} not executed: ${allowed.reason}` });
          return;
        }
        if (c.usesBrowser && !deps.browserFactory) {
          counters.rejected++;
          await store.updateCandidate(c.candidateId, { status: "rejected", rejectionReason: "browser runtime unavailable on this worker" });
          return;
        }
        await store.updateCandidate(c.candidateId, { status: "testing" });
        const runs: ValidationRun[] = [];
        for (let i = 0; i < cfg.minValidation.minSamples; i++) {
          if (await store.isCancelRequested(jobId)) {
            cancelled = true;
            return;
          }
          const inputs = c.testInputs[i % c.testInputs.length] ?? {};
          const settle = budget.reserve(deps.computeCostPerCallUsd * 3);
          const r = await runWorkflow(c.workflow, inputs, {
            connectors: resolver,
            environment: "sandbox",
            timeoutMs: 15_000,
            allowedSideEffects: c.cand.sideEffect === "read" ? ["read"] : ["read", "write_reversible"],
            idempotencyKey: `discovery-${jobId}-${c.candidateId}-${i}`,
            ...(deps.browserFactory ? { browser: { factory: deps.browserFactory, targets: { [service.slug]: { origin: service.baseUrl, approvedSelectors: service.approvedSelectors } } } } : {}),
          });
          const cost = r.httpCalls * deps.computeCostPerCallUsd + r.browserSteps * deps.computeCostPerCallUsd * 5;
          settle(cost);
          computeSpend += cost;
          const v = verifyOutcome({ sideEffect: c.cand.sideEffect, evidence: r.evidence, output: r.output, outputSchema: c.workflow.outputSchema ?? null, assertionFailed: r.assertionFailed, error: r.error, writeDispatched: r.writeDispatched });
          runs.push({ status: v.status, durationMs: r.durationMs, costUsd: cost, failureClass: v.failureClass, evidence: v.evidence, inputs, output: v.status === "VERIFIED_SUCCESS" ? r.output : null });
          // Stop as soon as the remaining samples could not make it pass even if they all succeeded.
          const left = cfg.minValidation.minSamples - runs.length;
          const ok = runs.filter((x) => x.status === "VERIFIED_SUCCESS").length;
          if (left > 0 && !promotionDecision(ok + left, cfg.minValidation.minSamples, { minSamples: cfg.minValidation.minSamples, minWilsonLower: cfg.minValidation.minWilsonLowerBound }).promote) break;
        }
        const successes = runs.filter((r) => r.status === "VERIFIED_SUCCESS").length;
        const decision = promotionDecision(successes, runs.length, { minSamples: cfg.minValidation.minSamples, minWilsonLower: cfg.minValidation.minWilsonLowerBound });
        const issues = runs.filter((r) => r.status !== "VERIFIED_SUCCESS").map((r) => `${r.status}${r.failureClass ? ` (${r.failureClass})` : ""}`);
        const validation = { attempts: runs.length, successes, wilsonLower: decision.wilson?.lower ?? null, issues: [...new Set(issues)] };
        if (decision.promote) {
          counters.verified++;
          verifiedList.push({ ...c, runs });
          await store.updateCandidate(c.candidateId, { status: "verified", validation, costUsd: runs.reduce((s, r) => s + r.costUsd, 0) });
          await store.updateJob(jobId, { candidatesVerified: counters.verified }, { level: "info", message: `verified ${c.cand.actionKey}: ${decision.reason}` });
        } else {
          counters.rejected++;
          await store.updateCandidate(c.candidateId, { status: "rejected", validation, rejectionReason: decision.reason });
          await store.updateJob(jobId, { candidatesRejected: counters.rejected }, { level: "warn", message: `rejected ${c.cand.actionKey}: ${decision.reason}` });
        }
      },
      stopFlag,
    );
    await checkCancel();
    await stage("verify", `${counters.verified} workflows passed verification`);

    /* 8-9. PUBLISH ------------------------------------------------------- */
    await stage("publish", "publishing validated workflows to the action registry");
    const perCandidateDiscoveryCost = verifiedList.length ? (meter.costUsd + computeSpend) / Math.max(1, compiled.length) : 0;
    for (const v of verifiedList) {
      const res = await store.publish({
        orgId: job.orgId,
        jobId,
        candidateId: v.candidateId,
        serviceId: service.id,
        actionKey: v.cand.actionKey,
        name: v.cand.name,
        category: service.category,
        description: v.cand.description,
        inputSchema: inputSchemaFromSpecs(v.workflow.inputs),
        outputSchema: v.workflow.outputSchema ?? null,
        sideEffect: v.cand.sideEffect,
        executionMethod: v.usesBrowser ? "browser_workflow" : "cached_workflow",
        verificationMethod: v.verification,
        workflow: v.workflow,
        hash: v.hash,
        validationRuns: v.runs,
        discoveryCostUsd: perCandidateDiscoveryCost,
        provenance,
        forceApproval: cfg.reason === "repair",
      });
      await store.markCandidatePublished(v.candidateId, res);
      if (res.status !== "unchanged") counters.published++;
      await log("info", res.status === "candidate" ? `${v.cand.actionKey} v${res.version} awaiting human approval (approval ${res.approvalId})` : res.status === "unchanged" ? `${v.cand.actionKey} unchanged (same workflow hash) — revalidated` : `published ${v.cand.actionKey} v${res.version}`);
    }
    await store.updateJob(jobId, { status: "completed", stage: "done", progress: 1, actionsPublished: counters.published, finishedAt: new Date(), tokensIn: meter.inputTokens, tokensOut: meter.outputTokens, modelCalls: meter.calls, costUsd: meter.costUsd + computeSpend }, { level: "info", message: `completed: ${counters.published} published, ${counters.verified} verified, ${counters.rejected} rejected` });
    return { status: "completed", published: counters.published, verified: counters.verified, rejected: counters.rejected, costUsd: meter.costUsd + computeSpend };
  } catch (e) {
    const status = e instanceof DiscoveryCancelled ? "cancelled" : e instanceof BudgetExceededError ? "budget_exceeded" : "failed";
    await store.updateJob(
      jobId,
      { status, finishedAt: new Date(), error: status === "cancelled" ? null : (e as Error).message, tokensIn: meter.inputTokens, tokensOut: meter.outputTokens, modelCalls: meter.calls, costUsd: meter.costUsd + computeSpend, actionsPublished: counters.published },
      { level: status === "cancelled" ? "warn" : "error", message: status === "cancelled" ? "job cancelled" : (e as Error).message },
    );
    return { status, published: counters.published, verified: counters.verified, rejected: counters.rejected, costUsd: meter.costUsd + computeSpend };
  }
}

async function repairKeys(store: DiscoveryStore, orgId: string, actionId: string): Promise<string[]> {
  const key = await store.actionKeyById(orgId, actionId);
  return key ? [key] : [];
}

interface BuiltWorkflow {
  ok: boolean;
  workflow: WorkflowDefinition;
  hash: string;
  issues: string[];
  testInputs: Array<Record<string, unknown>>;
  usesBrowser: boolean;
  verification: EvidenceType;
}

/** Turn a generated (model or deterministic) plan into a validated DSL workflow. */
export function buildWorkflow(cand: IdentifiedAction, gen: GeneratedWorkflow, ops: ConnectorOperation[], connectorId: string, catalog: ConnectorCatalog): BuiltWorkflow {
  const inputs: Record<string, InputFieldSpec> = {};
  for (const i of gen.inputs) {
    inputs[i.name] = { type: i.type, required: i.required, description: i.description, ...(i.enumValues.length ? { enum: i.enumValues } : {}), ...(i.pattern ? { pattern: i.pattern } : {}) };
  }
  const testInputs: Array<Record<string, unknown>> = [];
  for (const t of gen.testInputsJson) {
    try {
      const v = JSON.parse(t) as unknown;
      if (v && typeof v === "object" && !Array.isArray(v)) testInputs.push(v as Record<string, unknown>);
    } catch {
      /* ignore malformed sample */
    }
  }
  const fail = (issues: string[]): BuiltWorkflow => ({ ok: false, workflow: null as unknown as WorkflowDefinition, hash: "", issues, testInputs, usesBrowser: false, verification: "none" });
  if (testInputs.length === 0) return fail(["no usable test inputs"]);

  if (gen.mode === "browser") {
    if (!gen.browser) return fail(["browser mode without browser plan"]);
    const b = gen.browser;
    const def = {
      name: cand.actionKey.split(".").slice(1).join("."),
      version: 1,
      description: cand.description,
      sideEffect: "read" as const,
      inputs,
      outputSchema: { type: "array", items: { type: "string" }, minItems: 1 } as SchemaLite,
      steps: [
        { type: "browser_navigate", connector: connectorId, path: b.pagePath },
        ...b.fills.map((f) => ({ type: "browser_fill", selector: f.selector, value: `$input.${f.inputName}` })),
        { type: "browser_click", selector: b.submitSelector },
        { type: "browser_select", selector: b.resultItemSelector, all: true, saveAs: "results", ...(b.resultAttribute ? { attribute: b.resultAttribute } : {}) },
        { type: "verify_outcome", method: "state_change", condition: gen.verification.condition ?? "len(results) > 0" },
        { type: "return", value: "$results" },
      ],
    };
    const v = validateWorkflow(def, { catalog });
    if (!v.ok || !v.workflow) return fail(v.issues.filter((i) => i.severity === "error").map((i) => `${i.path}: ${i.message}`));
    return { ok: true, workflow: v.workflow, hash: hashWorkflow(v.workflow), issues: [], testInputs, usesBrowser: true, verification: "state_change" };
  }

  if (gen.calls.length === 0) return fail(["no API calls generated"]);
  const lastOp = ops.find((o) => o.operationId === gen.calls[gen.calls.length - 1]!.operation);
  const path: ExplorationPath = {
    actionKey: cand.actionKey,
    description: cand.description,
    sideEffect: cand.sideEffect,
    inputs,
    calls: gen.calls.map((c, i) => {
      const args: Record<string, unknown> = {};
      for (const a of c.arguments) args[a.name] = parseArgValue(a.value);
      if (c.bodyFields.length) args.body = Object.fromEntries(c.bodyFields.map((f) => [f.name, parseArgValue(f.value)]));
      return { connector: connectorId, operation: c.operation, arguments: args, saveAs: i === gen.calls.length - 1 ? "response" : `step${i + 1}`, expectStatus: c.expectStatus.length ? c.expectStatus : [200] };
    }),
    output: { from: gen.outputFrom, ...(lastOp?.responseSchema && gen.outputFrom === "$response.body" ? { schema: lastOp.responseSchema } : {}) },
    verification:
      gen.verification.method === "confirmation_id" && gen.verification.confirmationRef
        ? { method: "confirmation_id", ref: gen.verification.confirmationRef }
        : gen.verification.method === "follow_up_request" && gen.verification.followUpOperation
          ? {
              method: "follow_up_request",
              connector: connectorId,
              operation: gen.verification.followUpOperation,
              arguments: Object.fromEntries(gen.verification.followUpArguments.map((a) => [a.name, parseArgValue(a.value)])),
              condition: gen.verification.condition ?? "followUp.statusCode == 200",
            }
          : { method: "provider_response" },
  };
  const res = compileExplorationPath(path, 1, catalog);
  if (!res.ok || !res.workflow || !res.hash) return fail(res.issues.filter((i) => i.severity === "error").map((i) => `${i.path}: ${i.message}`));
  const verification: EvidenceType = path.verification.method === "confirmation_id" ? "confirmation_id" : path.verification.method === "follow_up_request" ? "follow_up_request" : "provider_response";
  return { ok: true, workflow: res.workflow, hash: res.hash, issues: [], testInputs, usesBrowser: false, verification };
}
