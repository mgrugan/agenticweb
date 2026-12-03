import { z } from "zod";
import { validateSchemaLite, type ExecutionEnvironment, type SchemaLite } from "@iae/shared-types";
import type { ConnectorOperation, ConnectorResolver } from "@iae/integrations";
import type { ModelProvider } from "@iae/model-provider";
import { UNTRUSTED_DATA_SYSTEM_NOTICE, wrapUntrusted } from "@iae/policy-engine";
import { getPath } from "@iae/workflow-compiler";
import type { EvidenceItem } from "@iae/verification-engine";
import { classifyError } from "./failures.js";

/**
 * AI-assisted exploration strategy (the "raw agent" baseline).
 * Each execution asks the model to plan from the full operation catalog, executes the plan
 * (read-only operations only), and asks the model to interpret the result. No compiled
 * workflow is reused. Success is still decided by observable evidence, never by the model.
 */

export const ExecutionPlanZ = z.object({
  reasoning: z.string().max(2000),
  calls: z
    .array(
      z.object({
        operation: z.string(),
        /** Arguments as name / JSON-encoded value pairs (structured-output friendly). */
        arguments: z.array(z.object({ name: z.string(), valueJson: z.string() })).max(20),
      }),
    )
    .min(1)
    .max(5),
  /** Dotted path into the last response, e.g. "body" or "body.items". */
  outputPath: z.string().max(200),
});
export type ExecutionPlan = z.infer<typeof ExecutionPlanZ>;

export const InterpretationZ = z.object({ summary: z.string().max(2000), looksSuccessful: z.boolean() });

export interface PlanTaskInput {
  actionKey: string;
  description: string;
  inputs: Record<string, unknown>;
  operations: Array<Pick<ConnectorOperation, "operationId" | "method" | "path" | "summary" | "sideEffect" | "actionKeyHint"> & { parameters: string[] }>;
}

/** Rule-based planner used by the deterministic provider. */
export function deterministicPlanSolver(raw: unknown): ExecutionPlan {
  const input = raw as PlanTaskInput;
  const reads = input.operations.filter((o) => o.sideEffect === "read");
  const tail = input.actionKey.split(".").slice(1).join(".");
  const op =
    reads.find((o) => o.actionKeyHint === input.actionKey) ??
    reads.find((o) => o.actionKeyHint && o.actionKeyHint.endsWith(tail)) ??
    reads.find((o) => tail.split(".").every((w) => `${o.operationId} ${o.summary}`.toLowerCase().includes(w.replace(/s$/, "")))) ??
    reads[0];
  if (!op) return { reasoning: "no read operation available", calls: [{ operation: "none", arguments: [] }], outputPath: "body" };
  const args: Array<{ name: string; valueJson: string }> = [];
  for (const p of op.parameters) if (p in input.inputs) args.push({ name: p, valueJson: JSON.stringify(input.inputs[p]) });
  return { reasoning: `Matched ${op.operationId} to ${input.actionKey} and bound ${args.map((a) => a.name).join(", ") || "no"} arguments by name.`, calls: [{ operation: op.operationId, arguments: args }], outputPath: "body" };
}

export function deterministicInterpretSolver(raw: unknown): z.infer<typeof InterpretationZ> {
  const input = raw as { statusCode: number };
  return { summary: `Provider responded with status ${input.statusCode}.`, looksSuccessful: input.statusCode >= 200 && input.statusCode < 300 };
}

export interface ExploreResult {
  output: unknown;
  evidence: EvidenceItem[];
  error: { message: string; failureClass: import("@iae/shared-types").FailureClass } | null;
  modelCalls: number;
  modelCostUsd: number;
  tokensIn: number;
  tokensOut: number;
  httpCalls: number;
  durationMs: number;
}

export async function exploreAndExecute(opts: {
  provider: ModelProvider;
  connectors: ConnectorResolver;
  connectorId: string;
  actionKey: string;
  description: string;
  inputs: Record<string, unknown>;
  outputSchema: SchemaLite | null;
  environment: ExecutionEnvironment;
  timeoutMs: number;
}): Promise<ExploreResult> {
  const started = Date.now();
  let modelCalls = 0;
  let modelCostUsd = 0;
  let tokensIn = 0;
  let tokensOut = 0;
  let httpCalls = 0;
  const evidence: EvidenceItem[] = [];
  try {
    const connector = await opts.connectors.get(opts.connectorId);
    const operations = await connector.listOperations();
    const taskInput: PlanTaskInput = {
      actionKey: opts.actionKey,
      description: opts.description,
      inputs: opts.inputs,
      operations: operations.map((o) => ({
        operationId: o.operationId,
        method: o.method,
        path: o.path,
        summary: o.summary,
        sideEffect: o.sideEffect,
        ...(o.actionKeyHint ? { actionKeyHint: o.actionKeyHint } : {}),
        parameters: o.parameters.map((p) => p.name),
      })),
    };
    const plan = await opts.provider.generateStructured({
      purpose: "execution.plan",
      task: { kind: "plan_execution", input: taskInput },
      system: `You plan API calls for an agent task. Only use read-only operations. ${UNTRUSTED_DATA_SYSTEM_NOTICE}`,
      prompt: `Task: ${opts.actionKey} — ${opts.description}\nInputs: ${JSON.stringify(opts.inputs)}\n${wrapUntrusted("operation-catalog", JSON.stringify(operations))}`,
      schema: ExecutionPlanZ,
      maxTokens: 4000,
    });
    modelCalls++;
    modelCostUsd += plan.costUsd;
    tokensIn += plan.usage.inputTokens;
    tokensOut += plan.usage.outputTokens;
    let last: { statusCode: number; body: unknown } | null = null;
    for (const call of plan.data.calls) {
      const op = operations.find((o) => o.operationId === call.operation);
      if (!op) return done({ message: `model planned unknown operation ${call.operation}`, failureClass: "structural" });
      if (op.sideEffect !== "read") return done({ message: "AI exploration may only execute read operations", failureClass: "policy" });
      httpCalls++;
      const args: Record<string, unknown> = {};
      for (const a of call.arguments) {
        try {
          args[a.name] = JSON.parse(a.valueJson);
        } catch {
          args[a.name] = a.valueJson;
        }
      }
      const res = await connector.invoke(op.operationId, args, { timeoutMs: Math.max(100, opts.timeoutMs - (Date.now() - started)), environment: opts.environment });
      last = { statusCode: res.statusCode, body: res.body };
    }
    const interp = await opts.provider.generateStructured({
      purpose: "execution.interpret",
      task: { kind: "interpret_result", input: { statusCode: last!.statusCode } },
      system: `Summarise an API response. ${UNTRUSTED_DATA_SYSTEM_NOTICE}`,
      prompt: `Status ${last!.statusCode}\n${wrapUntrusted("api-response", JSON.stringify(last!.body))}`,
      schema: InterpretationZ,
      maxTokens: 1000,
    });
    modelCalls++;
    modelCostUsd += interp.costUsd;
    tokensIn += interp.usage.inputTokens;
    tokensOut += interp.usage.outputTokens;
    // The model's opinion is recorded but ignored by the verifier.
    evidence.push({ type: "model_claim", confirmed: interp.data.looksSuccessful });
    const ok = last!.statusCode >= 200 && last!.statusCode < 300;
    evidence.push({ type: "provider_response", confirmed: ok, details: { statusCode: last!.statusCode } });
    const output = plan.data.outputPath ? getPath({ ...last! }, plan.data.outputPath) : last!.body;
    if (!ok) return done({ message: `provider returned ${last!.statusCode}`, failureClass: last!.statusCode >= 500 ? "transient" : "validation" }, output);
    if (opts.outputSchema) {
      const issues = validateSchemaLite(opts.outputSchema, output);
      if (issues.length) return done({ message: `output schema mismatch: ${issues[0]!.message}`, failureClass: "structural" }, output);
    }
    return done(null, output);
  } catch (err) {
    return done(classifyError(err));
  }
  function done(error: ExploreResult["error"], output?: unknown): ExploreResult {
    return { output, evidence, error, modelCalls, modelCostUsd, tokensIn, tokensOut, httpCalls, durationMs: Date.now() - started };
  }
}
