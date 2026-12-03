import type { FailureClass } from "@iae/shared-types";
import { ConnectorError } from "@iae/integrations";
import { BudgetExceededError, PolicyViolationError } from "@iae/policy-engine";
import { ExpressionError } from "@iae/workflow-compiler";

export class StepFailure extends Error {
  constructor(
    message: string,
    readonly failureClass: FailureClass,
    readonly stepIndex?: string,
  ) {
    super(message);
    this.name = "StepFailure";
  }
}

/**
 * Classify an HTTP outcome that failed an assertion.
 *  - 429 → rate_limited, 5xx/408 → transient
 *  - 404/405/410 without a provider error envelope → structural (endpoint moved/removed)
 *  - 4xx carrying a provider error envelope `{ error: { code } }` → validation (bad input, not the workflow's fault)
 */
export function classifyHttpFailure(status: number | undefined, body: unknown): FailureClass {
  if (status === undefined) return "structural";
  if (status === 429) return "rate_limited";
  if (status >= 500 || status === 408) return "transient";
  const providerError =
    body !== null && typeof body === "object" && typeof (body as { error?: unknown }).error === "object" && (body as { error: { code?: unknown } }).error?.code !== undefined;
  if ([404, 405, 410].includes(status)) return providerError ? "validation" : "structural";
  if (status >= 400) return providerError ? "validation" : "structural";
  return "structural"; // 2xx/3xx that failed an assertion → contract changed
}

export function classifyError(err: unknown): { failureClass: FailureClass; message: string } {
  if (err instanceof StepFailure) return { failureClass: err.failureClass, message: err.message };
  if (err instanceof BudgetExceededError) return { failureClass: "budget", message: err.message };
  if (err instanceof PolicyViolationError) return { failureClass: "policy", message: err.message };
  if (err instanceof ExpressionError) return { failureClass: "structural", message: err.message };
  if (err instanceof ConnectorError) {
    const map: Record<ConnectorError["kind"], FailureClass> = {
      not_found: "structural",
      bad_arguments: "validation",
      transport: "transient",
      timeout: "timeout",
      policy: "policy",
    };
    return { failureClass: map[err.kind], message: err.message };
  }
  const e = err as Error;
  if (e?.name === "AbortError" || /timed? ?out|aborted/i.test(e?.message ?? "")) return { failureClass: "timeout", message: e.message };
  return { failureClass: "unknown", message: e?.message ?? String(err) };
}

export const RETRYABLE: FailureClass[] = ["transient", "rate_limited", "timeout"];
