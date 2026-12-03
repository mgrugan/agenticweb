import type { StepType, WorkflowStep } from "@iae/shared-types";
import { STEP_TYPES } from "@iae/shared-types";
import { isRecord } from "./utils";

export interface StepView {
  index: string;
  type: StepType | "unknown";
  id: string | null;
  title: string;
  detail: string[];
  raw: unknown;
  children: { label: string; steps: StepView[] }[];
}

export interface WorkflowSummary {
  name: string | null;
  version: number | null;
  description: string | null;
  sideEffect: string | null;
  inputs: string[];
  steps: StepView[];
}

function isStepType(t: unknown): t is StepType {
  return typeof t === "string" && (STEP_TYPES as readonly string[]).includes(t);
}

function str(v: unknown): string {
  if (typeof v === "string") return v;
  try {
    return JSON.stringify(v);
  } catch {
    return String(v);
  }
}

const TITLES: Record<StepType, string> = {
  http_request: "HTTP request",
  browser_navigate: "Navigate",
  browser_select: "Select",
  browser_fill: "Fill",
  browser_click: "Click",
  extract: "Extract",
  assert: "Assert",
  assert_schema: "Assert schema",
  verify_outcome: "Verify outcome",
  return: "Return",
  branch: "Branch",
};

export function stepTitle(t: StepType | "unknown"): string {
  return t === "unknown" ? "Unknown step" : TITLES[t];
}

function describe(step: Record<string, unknown>, type: StepType): string[] {
  const s = step as Partial<WorkflowStep> & Record<string, unknown>;
  switch (type) {
    case "http_request":
      return [`${str(s.connector)}.${str(s.operation)}`, s.saveAs ? `→ $${str(s.saveAs)}` : ""].filter(Boolean);
    case "browser_navigate":
      return [`${str(s.connector)} ${str(s.path)}`];
    case "browser_select":
      return [str(s.selector), s.saveAs ? `→ $${str(s.saveAs)}` : ""].filter(Boolean);
    case "browser_fill":
      return [`${str(s.selector)} = ${str(s.value)}`];
    case "browser_click":
      return [str(s.selector)];
    case "extract":
      return [`${str(s.from)} → $${str(s.saveAs)}`];
    case "assert":
      return [str(s.condition)];
    case "assert_schema":
      return [`${str(s.target)} matches schema`];
    case "verify_outcome":
      return [
        `method: ${str(s.method)}`,
        s.condition ? str(s.condition) : "",
        s.confirmationRef ? `ref: ${str(s.confirmationRef)}` : "",
        isRecord(s.followUp) ? `follow-up: ${str(s.followUp.connector)}.${str(s.followUp.operation)}` : "",
      ].filter(Boolean);
    case "return":
      return [str(s.value)];
    case "branch":
      return [`if ${str(s.condition)}`];
  }
}

export function parseSteps(steps: unknown, prefix = ""): StepView[] {
  if (!Array.isArray(steps)) return [];
  return steps.map((raw, i): StepView => {
    const index = prefix ? `${prefix}.${i + 1}` : String(i + 1);
    if (!isRecord(raw) || !isStepType(raw.type)) {
      return { index, type: "unknown", id: null, title: "Unknown step", detail: [str(raw)], raw, children: [] };
    }
    const type = raw.type;
    const children: StepView["children"] = [];
    if (type === "branch") {
      children.push({ label: "then", steps: parseSteps(raw.then, `${index}a`) });
      if (Array.isArray(raw.else)) children.push({ label: "else", steps: parseSteps(raw.else, `${index}b`) });
    }
    return {
      index,
      type,
      id: typeof raw.id === "string" ? raw.id : null,
      title: TITLES[type],
      detail: describe(raw, type),
      raw,
      children,
    };
  });
}

export function summarizeWorkflow(definition: unknown): WorkflowSummary {
  if (!isRecord(definition)) {
    return { name: null, version: null, description: null, sideEffect: null, inputs: [], steps: [] };
  }
  return {
    name: typeof definition.name === "string" ? definition.name : null,
    version: typeof definition.version === "number" ? definition.version : null,
    description: typeof definition.description === "string" ? definition.description : null,
    sideEffect: typeof definition.sideEffect === "string" ? definition.sideEffect : null,
    inputs: isRecord(definition.inputs) ? Object.keys(definition.inputs) : [],
    steps: parseSteps(definition.steps),
  };
}
