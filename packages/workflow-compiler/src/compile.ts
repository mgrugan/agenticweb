import { createHash } from "node:crypto";
import type { InputFieldSpec, SchemaLite, SideEffect, WorkflowDefinition, WorkflowStep } from "@iae/shared-types";
import { validateWorkflow, type ConnectorCatalog, type ValidationResult } from "./validate.js";

/**
 * An exploration path: the sequence of observed, successful operations that achieved a task,
 * plus the observable expectations that define success. The compiler turns this into a
 * deterministic, versioned workflow.
 */
export interface ExplorationPath {
  actionKey: string;
  description: string;
  sideEffect: SideEffect;
  inputs: Record<string, InputFieldSpec>;
  calls: Array<{
    connector: string;
    operation: string;
    /** Argument bindings: values may be literals or "$input.x" / "$prev.body.y" references. */
    arguments: Record<string, unknown>;
    saveAs?: string;
    expectStatus?: number[];
  }>;
  output: { from: string; schema?: SchemaLite };
  verification:
    | { method: "provider_response" }
    | { method: "confirmation_id"; ref: string }
    | { method: "follow_up_request"; connector: string; operation: string; arguments: Record<string, unknown>; condition: string };
}

export interface CompileResult extends ValidationResult {
  hash: string | null;
}

function workflowName(actionKey: string): string {
  // commerce.orders.track -> orders.track (service prefix is implicit in the action registry)
  const parts = actionKey.split(".");
  return parts.length > 2 ? parts.slice(1).join(".") : actionKey;
}

export function compileExplorationPath(path: ExplorationPath, version: number, catalog?: ConnectorCatalog): CompileResult {
  const steps: WorkflowStep[] = [];
  path.calls.forEach((call, i) => {
    const saveAs = call.saveAs ?? (i === path.calls.length - 1 ? "response" : `step${i + 1}`);
    steps.push({ type: "http_request", connector: call.connector, operation: call.operation, arguments: call.arguments, saveAs });
    const statuses = call.expectStatus ?? [200];
    steps.push({
      type: "assert",
      condition: statuses.map((s) => `${saveAs}.statusCode == ${s}`).join(" || "),
      message: `${call.operation} returned an unexpected status`,
    });
  });
  if (path.output.schema) steps.push({ type: "assert_schema", target: path.output.from, schema: path.output.schema });
  const v = path.verification;
  if (v.method === "provider_response") {
    steps.push({ type: "verify_outcome", method: "provider_response", condition: "response.statusCode >= 200 && response.statusCode < 300" });
  } else if (v.method === "confirmation_id") {
    steps.push({ type: "verify_outcome", method: "confirmation_id", confirmationRef: v.ref });
  } else {
    steps.push({
      type: "verify_outcome",
      method: "follow_up_request",
      followUp: { connector: v.connector, operation: v.operation, arguments: v.arguments, saveAs: "followUp" },
      condition: v.condition,
    });
  }
  steps.push({ type: "return", value: path.output.from });
  const def: WorkflowDefinition = {
    name: workflowName(path.actionKey),
    version,
    description: path.description,
    sideEffect: path.sideEffect,
    inputs: path.inputs,
    outputSchema: path.output.schema,
    steps,
  };
  const res = validateWorkflow(def, { catalog });
  return { ...res, hash: res.workflow ? hashWorkflow(res.workflow) : null };
}

/** Canonical JSON (sorted keys) for stable hashing. */
export function canonicalJson(value: unknown): string {
  if (value === null || typeof value !== "object") return JSON.stringify(value);
  if (Array.isArray(value)) return `[${value.map(canonicalJson).join(",")}]`;
  const entries = Object.entries(value as Record<string, unknown>)
    .filter(([, v]) => v !== undefined)
    .sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0));
  return `{${entries.map(([k, v]) => `${JSON.stringify(k)}:${canonicalJson(v)}`).join(",")}}`;
}

/** Hash of the behaviour-defining parts of a workflow (excludes version number). */
export function hashWorkflow(wf: WorkflowDefinition): string {
  const { version: _v, ...rest } = wf;
  return createHash("sha256").update(canonicalJson(rest)).digest("hex");
}

/** Flatten steps (depth-first) for the normalised workflow_steps table. */
export function flattenSteps(steps: WorkflowStep[], acc: Array<{ ordinal: number; stepType: string; definition: WorkflowStep; path: string }> = [], prefix = "steps"): typeof acc {
  steps.forEach((s, i) => {
    acc.push({ ordinal: acc.length, stepType: s.type, definition: s, path: `${prefix}[${i}]` });
    if (s.type === "branch") {
      flattenSteps(s.then, acc, `${prefix}[${i}].then`);
      if (s.else) flattenSteps(s.else, acc, `${prefix}[${i}].else`);
    }
  });
  return acc;
}

/** Build the input SchemaLite for an action from workflow input specs. */
export function inputSchemaFromSpecs(inputs: Record<string, InputFieldSpec>): SchemaLite {
  const properties: Record<string, SchemaLite> = {};
  const required: string[] = [];
  for (const [k, spec] of Object.entries(inputs)) {
    if (spec.type === "string") properties[k] = { type: "string", ...(spec.enum ? { enum: spec.enum } : {}), ...(spec.pattern ? { pattern: spec.pattern } : {}), ...(spec.description ? { description: spec.description } : {}) };
    else if (spec.type === "number" || spec.type === "integer") properties[k] = { type: spec.type, ...(spec.description ? { description: spec.description } : {}) };
    else if (spec.type === "boolean") properties[k] = { type: "boolean" };
    else if (spec.type === "array") properties[k] = { type: "array" };
    else properties[k] = { type: "object" };
    if (spec.required) required.push(k);
  }
  return { type: "object", properties, required, additionalProperties: false };
}

/** Find the primary (first) http operation of a workflow — used for the direct API strategy. */
export function primaryOperation(wf: WorkflowDefinition): { connector: string; operation: string; arguments: Record<string, unknown> } | null {
  for (const s of wf.steps) if (s.type === "http_request") return { connector: s.connector, operation: s.operation, arguments: s.arguments };
  return null;
}
