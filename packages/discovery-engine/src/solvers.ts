import type { ConnectorOperation, InspectedForm } from "@iae/integrations";
import { deterministicInterpretSolver, deterministicPlanSolver } from "@iae/execution-engine";
import type { DeterministicSolver } from "@iae/model-provider";
import type { GeneratedWorkflow, IdentifiedAction, IdentifiedActions } from "./schemas.js";

export interface IdentifyTaskInput {
  service: { slug: string; category: string; name: string };
  operations: ConnectorOperation[];
  forms: InspectedForm[];
  restrictToKeys: string[] | null;
}

export interface GenerateTaskInput {
  connectorId: string;
  candidate: IdentifiedAction;
  operations: ConnectorOperation[];
  forms: InspectedForm[];
}

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "");

export function deriveActionKey(category: string, op: ConnectorOperation): string {
  if (op.actionKeyHint && /^[a-z][a-z0-9_]*(\.[a-z][a-z0-9_]*){2}$/.test(op.actionKeyHint) && op.actionKeyHint.startsWith(`${category}.`)) return op.actionKeyHint;
  const verb = slug(op.operationId.replace(/([A-Z]).*/, "")) || op.method.toLowerCase();
  const resource = slug(op.tags[0] ?? op.path.split("/").filter((p) => p && !p.startsWith("{"))[0] ?? "resource");
  return `${category}.${resource}.${verb}`;
}

/** Rule-based action identification from an operation catalog and annotated forms. */
export function identifySolver(raw: unknown): IdentifiedActions {
  const input = raw as IdentifyTaskInput;
  const seen = new Set<string>();
  const actions: IdentifiedAction[] = [];
  for (const op of input.operations) {
    if (op.deprecated) continue;
    const actionKey = deriveActionKey(input.service.category, op);
    if (seen.has(actionKey)) continue;
    if (input.restrictToKeys && !input.restrictToKeys.includes(actionKey)) continue;
    seen.add(actionKey);
    actions.push({
      actionKey,
      name: op.summary,
      description: op.description || op.summary,
      category: input.service.category,
      operationIds: [op.operationId],
      formAction: null,
      sideEffect: op.sideEffect,
      rationale: `${op.method} ${op.path} maps to a single, self-contained capability.`,
    });
  }
  for (const form of input.forms) {
    const actionKey = form.action;
    if (seen.has(actionKey) || !actionKey.startsWith(`${input.service.category}.`)) continue;
    if (input.restrictToKeys && !input.restrictToKeys.includes(actionKey)) continue;
    seen.add(actionKey);
    actions.push({ actionKey, name: form.description, description: `${form.description} (website form at ${form.pagePath})`, category: input.service.category, operationIds: [], formAction: form.action, sideEffect: "read", rationale: "Owner-annotated website form." });
  }
  return { actions };
}

function exampleFor(type: string, name: string): unknown {
  if (type === "integer" || type === "number") return 1;
  if (type === "boolean") return true;
  return `sample-${name}`;
}

/** Rule-based workflow generation: one operation, verification from spec annotations. */
export function generateSolver(raw: unknown): GeneratedWorkflow {
  const input = raw as GenerateTaskInput;
  const c = input.candidate;
  if (c.formAction) {
    const form = input.forms.find((f) => f.action === c.formAction);
    if (!form) throw new Error(`form ${c.formAction} not found`);
    const test: Record<string, unknown> = {};
    for (const f of form.fields) test[f.name] = f.example ?? exampleFor("string", f.name);
    return {
      inputs: form.fields.map((f) => ({ name: f.name, type: "string" as const, required: f.required, description: `${f.name} form field`, enumValues: [], pattern: null })),
      mode: "browser",
      calls: [],
      browser: {
        pagePath: form.pagePath,
        fills: form.fields.map((f) => ({ selector: f.selector, inputName: f.name })),
        submitSelector: form.submitSelector ?? "button[type=submit]",
        resultItemSelector: form.resultItemSelector ?? `${form.resultSelector ?? "body"} li`,
        resultAttribute: null,
      },
      outputFrom: "$results",
      verification: { method: "state_change", confirmationRef: null, followUpOperation: null, followUpArguments: [], condition: "len(results) > 0" },
      testInputsJson: [JSON.stringify(test)],
    };
  }
  const op = input.operations.find((o) => o.operationId === c.operationIds[0]);
  if (!op) throw new Error(`operation ${c.operationIds[0]} not in catalog`);
  const inputs: GeneratedWorkflow["inputs"] = [];
  const args: GeneratedWorkflow["calls"][number]["arguments"] = [];
  const bodyFields: GeneratedWorkflow["calls"][number]["bodyFields"] = [];
  const test: Record<string, unknown> = {};
  const bodyExample = (op.requestBodyExample ?? {}) as Record<string, unknown>;
  for (const p of op.parameters) {
    if (p.in === "body") {
      if (p.schema.type === "object") {
        for (const [name, s] of Object.entries(p.schema.properties ?? {})) {
          inputs.push({
            name,
            type: s.type === "any" || s.type === "null" ? "string" : s.type,
            required: (p.schema.required ?? []).includes(name),
            description: ("description" in s && s.description) || `${name} field`,
            enumValues: s.type === "string" && s.enum ? s.enum : [],
            pattern: s.type === "string" && s.pattern ? s.pattern : null,
          });
          bodyFields.push({ name, value: `$input.${name}` });
          if (bodyExample[name] !== undefined) test[name] = bodyExample[name];
          else if ((p.schema.required ?? []).includes(name)) test[name] = exampleFor(s.type, name);
        }
      }
      continue;
    }
    if (p.in === "header") continue;
    inputs.push({
      name: p.name,
      type: p.schema.type === "any" || p.schema.type === "null" ? "string" : p.schema.type,
      required: p.required,
      description: p.description ?? `${p.name} (${p.in} parameter)`,
      enumValues: p.schema.type === "string" && p.schema.enum ? p.schema.enum : [],
      pattern: p.schema.type === "string" && p.schema.pattern ? p.schema.pattern : null,
    });
    args.push({ name: p.name, value: `$input.${p.name}` });
    if (p.example !== undefined) test[p.name] = p.example;
    else if (p.required) test[p.name] = exampleFor(p.schema.type, p.name);
  }
  let verification: GeneratedWorkflow["verification"] = { method: "provider_response", confirmationRef: null, followUpOperation: null, followUpArguments: [], condition: null };
  if (op.verifyWith) {
    verification = {
      method: "follow_up_request",
      confirmationRef: null,
      followUpOperation: op.verifyWith.operationId,
      followUpArguments: Object.entries(op.verifyWith.arguments).map(([name, value]) => ({ name, value })),
      condition: op.verifyWith.condition ?? "followUp.statusCode == 200",
    };
  } else if (op.confirmationField) {
    verification = { method: "confirmation_id", confirmationRef: `$response.body.${op.confirmationField}`, followUpOperation: null, followUpArguments: [], condition: null };
  }
  return {
    inputs,
    mode: "api",
    calls: [{ operation: op.operationId, arguments: args, bodyFields, expectStatus: [op.successStatus ?? 200] }],
    browser: null,
    outputFrom: "$response.body",
    verification,
    testInputsJson: [JSON.stringify(test)],
  };
}

/** All deterministic solvers used across discovery and execution. */
export function deterministicSolvers(): Record<string, DeterministicSolver> {
  return {
    identify_actions: identifySolver,
    generate_workflow: generateSolver,
    plan_execution: deterministicPlanSolver,
    interpret_result: deterministicInterpretSolver,
  };
}
