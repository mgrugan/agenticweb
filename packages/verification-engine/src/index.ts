import { createHash } from "node:crypto";
import {
  validateSchemaLite,
  type EvidenceType,
  type ExecutionReceipt,
  type ExecutionStatus,
  type FailureClass,
  type SchemaLite,
  type SideEffect,
} from "@iae/shared-types";

/**
 * Verification engine. Success is derived only from observable evidence collected during
 * execution — provider responses, schema validation, confirmation identifiers, follow-up reads
 * and state changes. A model saying "done" is never evidence.
 */

export interface EvidenceItem {
  type: EvidenceType | "model_claim";
  confirmed: boolean;
  details?: Record<string, unknown>;
}

export interface VerificationInput {
  sideEffect: SideEffect;
  evidence: EvidenceItem[];
  output: unknown;
  outputSchema?: SchemaLite | null;
  /** An assertion in the workflow failed. */
  assertionFailed?: boolean;
  /** Error raised during execution, if any. */
  error?: { message: string; failureClass: FailureClass } | null;
  /** A write request was dispatched to the provider (outcome may be uncertain). */
  writeDispatched?: boolean;
}

export interface VerificationResult {
  status: Extract<ExecutionStatus, "VERIFIED_SUCCESS" | "FAILED" | "UNKNOWN">;
  evidence: Array<{ type: EvidenceType; confirmed: boolean; details?: Record<string, unknown> }>;
  failureClass: FailureClass | null;
  reason: string;
}

const STRONG_WRITE_EVIDENCE: EvidenceType[] = ["confirmation_id", "follow_up_request", "state_change"];

export function verifyOutcome(input: VerificationInput): VerificationResult {
  // Model claims are discarded outright.
  const evidence = input.evidence
    .filter((e): e is EvidenceItem & { type: EvidenceType } => e.type !== "model_claim")
    .map((e) => ({ type: e.type, confirmed: e.confirmed, ...(e.details ? { details: e.details } : {}) }));

  if (input.outputSchema && input.output !== undefined && !input.error) {
    const issues = validateSchemaLite(input.outputSchema, input.output);
    evidence.push({ type: "schema_validation", confirmed: issues.length === 0, details: issues.length ? { issues: issues.slice(0, 10) } : { valid: true } });
  }

  if (input.error) {
    // If a write was sent and we then lost the connection/timed out, we cannot know whether it happened.
    if (input.writeDispatched && input.sideEffect !== "read" && (input.error.failureClass === "timeout" || input.error.failureClass === "transient" || input.error.failureClass === "unknown")) {
      return { status: "UNKNOWN", evidence, failureClass: input.error.failureClass, reason: `write outcome uncertain: ${input.error.message}` };
    }
    return { status: "FAILED", evidence, failureClass: input.error.failureClass, reason: input.error.message };
  }

  const refuted = evidence.find((e) => !e.confirmed);
  if (input.assertionFailed || refuted) {
    return {
      status: "FAILED",
      evidence,
      failureClass: "structural",
      reason: refuted ? `evidence '${refuted.type}' was not confirmed` : "workflow assertion failed",
    };
  }

  const confirmed = evidence.filter((e) => e.confirmed);
  if (confirmed.length === 0) {
    return { status: "UNKNOWN", evidence, failureClass: null, reason: "no observable evidence of the outcome" };
  }

  if (input.sideEffect !== "read" && !confirmed.some((e) => STRONG_WRITE_EVIDENCE.includes(e.type))) {
    return {
      status: "UNKNOWN",
      evidence,
      failureClass: null,
      reason: "write operation lacks a confirmation id, follow-up read or observed state change",
    };
  }

  return { status: "VERIFIED_SUCCESS", evidence, failureClass: null, reason: `verified by ${confirmed.map((e) => e.type).join(", ")}` };
}

export function canonicalize(value: unknown): string {
  if (value === null || typeof value !== "object") return JSON.stringify(value);
  if (Array.isArray(value)) return `[${value.map(canonicalize).join(",")}]`;
  return `{${Object.entries(value as Record<string, unknown>)
    .filter(([, v]) => v !== undefined)
    .sort(([a], [b]) => (a < b ? -1 : 1))
    .map(([k, v]) => `${JSON.stringify(k)}:${canonicalize(v)}`)
    .join(",")}}`;
}

/** Build a tamper-evident receipt. `receiptHash` covers every field except itself. */
export function buildReceipt(fields: Omit<ExecutionReceipt, "receiptHash">): ExecutionReceipt {
  const receiptHash = createHash("sha256").update(canonicalize(fields)).digest("hex");
  return { ...fields, receiptHash };
}

export function verifyReceiptHash(receipt: ExecutionReceipt): boolean {
  const { receiptHash, ...rest } = receipt;
  return createHash("sha256").update(canonicalize(rest)).digest("hex") === receiptHash;
}
