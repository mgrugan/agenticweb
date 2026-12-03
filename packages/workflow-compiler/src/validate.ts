import { WorkflowDefinitionZ, type SideEffect, type WorkflowDefinition, type WorkflowStep } from "@iae/shared-types";
import { collectRefs, conditionPaths, ExpressionError, parseCondition, parsePath } from "./expression.js";

export interface CatalogOperation {
  sideEffect: SideEffect;
  parameters: Array<{ name: string; required: boolean }>;
}
export interface ConnectorCatalog {
  [connectorId: string]: { operations: Record<string, CatalogOperation>; browser?: { approvedSelectors: string[] } };
}

export interface ValidationIssue {
  severity: "error" | "warning";
  path: string;
  message: string;
}

export interface ValidationResult {
  ok: boolean;
  workflow: WorkflowDefinition | null;
  issues: ValidationIssue[];
  /** Effective side effect computed from the operations used. */
  effectiveSideEffect: SideEffect | null;
  hasVerification: boolean;
  usesBrowser: boolean;
}

const SIDE_EFFECT_RANK: Record<SideEffect, number> = { read: 0, write_reversible: 1, write_irreversible: 2 };

export interface ValidateOptions {
  catalog?: ConnectorCatalog;
  /** Require at least one verification step (assert / assert_schema / verify_outcome). Default true. */
  requireVerification?: boolean;
}

/** Validate a workflow against the strict DSL schema plus static semantic checks. */
export function validateWorkflow(raw: unknown, opts: ValidateOptions = {}): ValidationResult {
  const issues: ValidationIssue[] = [];
  const parsed = WorkflowDefinitionZ.safeParse(raw);
  if (!parsed.success) {
    for (const i of parsed.error.issues) issues.push({ severity: "error", path: i.path.join(".") || "$", message: i.message });
    return { ok: false, workflow: null, issues, effectiveSideEffect: null, hasVerification: false, usesBrowser: false };
  }
  const wf = parsed.data;
  const defined = new Set<string>(["input"]);
  let effective: SideEffect = "read";
  let hasVerification = false;
  let hasReturn = false;
  let usesBrowser = false;
  let browserNavigated = false;

  const checkRef = (ref: string, where: string) => {
    let segs: Array<string | number>;
    try {
      segs = parsePath(ref);
    } catch (e) {
      issues.push({ severity: "error", path: where, message: (e as Error).message });
      return;
    }
    const root = String(segs[0]);
    if (!defined.has(root)) issues.push({ severity: "error", path: where, message: `reference ${ref} uses undefined variable '${root}'` });
    if (root === "input" && segs.length > 1 && !(String(segs[1]) in wf.inputs)) {
      issues.push({ severity: "error", path: where, message: `reference ${ref} uses undeclared input '${String(segs[1])}'` });
    }
  };
  const checkCondition = (cond: string, where: string) => {
    try {
      const ast = parseCondition(cond);
      for (const p of conditionPaths(ast)) checkRef(p.startsWith("$") ? p : `$${p}`, where);
    } catch (e) {
      if (e instanceof ExpressionError) issues.push({ severity: "error", path: where, message: `invalid condition: ${e.message}` });
      else throw e;
    }
  };
  const checkOperation = (connector: string, operation: string, args: Record<string, unknown>, where: string) => {
    if (!opts.catalog) return;
    const conn = opts.catalog[connector];
    if (!conn) {
      issues.push({ severity: "error", path: where, message: `unknown or unauthorised connector '${connector}'` });
      return;
    }
    const op = conn.operations[operation];
    if (!op) {
      issues.push({ severity: "error", path: where, message: `connector '${connector}' has no operation '${operation}'` });
      return;
    }
    for (const p of op.parameters) {
      if (p.required && !(p.name in args)) issues.push({ severity: "error", path: where, message: `missing required argument '${p.name}'` });
    }
    for (const k of Object.keys(args)) {
      if (k !== "body" && !op.parameters.some((p) => p.name === k)) {
        issues.push({ severity: "warning", path: where, message: `argument '${k}' is not a declared parameter` });
      }
    }
    if (SIDE_EFFECT_RANK[op.sideEffect] > SIDE_EFFECT_RANK[effective]) effective = op.sideEffect;
  };

  const walk = (steps: WorkflowStep[], prefix: string) => {
    steps.forEach((step, idx) => {
      const where = `${prefix}[${idx}]`;
      if (hasReturn) issues.push({ severity: "warning", path: where, message: "unreachable step after return" });
      switch (step.type) {
        case "http_request":
          collectRefs(step.arguments).forEach((r) => checkRef(r, where));
          checkOperation(step.connector, step.operation, step.arguments, where);
          defined.add(step.saveAs);
          break;
        case "browser_navigate":
          usesBrowser = true;
          browserNavigated = true;
          collectRefs(step.path).forEach((r) => checkRef(r, where));
          if (opts.catalog && !opts.catalog[step.connector]) issues.push({ severity: "error", path: where, message: `unknown connector '${step.connector}'` });
          break;
        case "browser_select":
        case "browser_fill":
        case "browser_click": {
          usesBrowser = true;
          if (!browserNavigated) issues.push({ severity: "error", path: where, message: `${step.type} before browser_navigate` });
          if (step.type === "browser_fill") collectRefs(step.value).forEach((r) => checkRef(r, where));
          if (step.type === "browser_click" && opts.catalog) {
            const approved = Object.values(opts.catalog).flatMap((c) => c.browser?.approvedSelectors ?? []);
            if (!approved.includes(step.selector)) {
              issues.push({ severity: "error", path: where, message: `click target '${step.selector}' is not an approved element interaction` });
            }
          }
          if (step.type === "browser_select") defined.add(step.saveAs);
          break;
        }
        case "extract":
          checkRef(step.from, where);
          defined.add(step.saveAs);
          break;
        case "assert":
          hasVerification = true;
          checkCondition(step.condition, where);
          break;
        case "assert_schema":
          hasVerification = true;
          checkRef(step.target, where);
          break;
        case "verify_outcome":
          hasVerification = true;
          if (step.condition) {
            if (step.followUp) defined.add(step.followUp.saveAs);
            checkCondition(step.condition, where);
          }
          if (step.method === "confirmation_id" && !step.confirmationRef) issues.push({ severity: "error", path: where, message: "confirmation_id verification requires confirmationRef" });
          if (step.confirmationRef) checkRef(step.confirmationRef, where);
          if (step.method === "follow_up_request") {
            if (!step.followUp) issues.push({ severity: "error", path: where, message: "follow_up_request verification requires followUp" });
            else {
              collectRefs(step.followUp.arguments).forEach((r) => checkRef(r, where));
              checkOperation(step.followUp.connector, step.followUp.operation, step.followUp.arguments, where);
              if (opts.catalog?.[step.followUp.connector]?.operations[step.followUp.operation]?.sideEffect !== undefined &&
                  opts.catalog[step.followUp.connector]!.operations[step.followUp.operation]!.sideEffect !== "read") {
                issues.push({ severity: "error", path: where, message: "follow-up verification requests must be read-only" });
              }
              defined.add(step.followUp.saveAs);
            }
          }
          if ((step.method === "schema_validation") && (!step.schema || !step.target)) issues.push({ severity: "error", path: where, message: "schema_validation requires schema and target" });
          if (step.target) checkRef(step.target, where);
          break;
        case "return":
          collectRefs(step.value).forEach((r) => checkRef(r, where));
          if (prefix === "steps") hasReturn = true;
          break;
        case "branch": {
          checkCondition(step.condition, where);
          const snapshot = new Set(defined);
          walk(step.then, `${where}.then`);
          const afterThen = new Set(defined);
          defined.clear();
          snapshot.forEach((d) => defined.add(d));
          if (step.else) walk(step.else, `${where}.else`);
          // only variables defined on both branches remain defined afterwards
          for (const d of [...defined]) if (!afterThen.has(d)) defined.delete(d);
          break;
        }
      }
    });
  };
  walk(wf.steps, "steps");

  if (!hasReturn) issues.push({ severity: "error", path: "steps", message: "workflow must end with a top-level return step" });
  if ((opts.requireVerification ?? true) && !hasVerification) {
    issues.push({ severity: "error", path: "steps", message: "workflow must contain at least one verification step (assert, assert_schema or verify_outcome)" });
  }
  if (opts.catalog && SIDE_EFFECT_RANK[effective] > SIDE_EFFECT_RANK[wf.sideEffect]) {
    issues.push({ severity: "error", path: "sideEffect", message: `declared sideEffect '${wf.sideEffect}' understates operations used ('${effective}')` });
  }
  if (effective !== "read" && wf.sideEffect !== "read") {
    const strongVerification = JSON.stringify(wf.steps).match(/"method":"(confirmation_id|follow_up_request|state_change)"/);
    if (!strongVerification) {
      issues.push({ severity: "error", path: "steps", message: "write workflows require confirmation_id, follow_up_request or state_change verification" });
    }
  }
  const ok = !issues.some((i) => i.severity === "error");
  return { ok, workflow: ok ? wf : null, issues, effectiveSideEffect: opts.catalog ? effective : wf.sideEffect, hasVerification, usesBrowser };
}
