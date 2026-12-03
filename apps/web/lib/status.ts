import type { BadgeTone } from "@/components/ui/badge";

/** One place to map every status-like enum to a badge tone. */
const TONES: Record<string, BadgeTone> = {
  // executions
  QUEUED: "neutral",
  RUNNING: "info",
  VERIFIED_SUCCESS: "success",
  FAILED: "danger",
  UNKNOWN: "warning",
  APPROVAL_REQUIRED: "primary",
  // actions
  candidate: "neutral",
  active: "success",
  degraded: "warning",
  disabled: "neutral",
  deprecated: "outline",
  // workflow versions
  superseded: "outline",
  rejected: "danger",
  // discovery jobs
  queued: "neutral",
  running: "info",
  completed: "success",
  failed: "danger",
  cancelled: "outline",
  budget_exceeded: "warning",
  // candidates
  proposed: "neutral",
  compiled: "neutral",
  testing: "info",
  verified: "success",
  published: "primary",
  awaiting_approval: "warning",
  // approvals
  pending: "warning",
  approved: "success",
  // workers
  idle: "neutral",
  busy: "info",
  offline: "danger",
  draining: "warning",
  // integrations
  implemented: "success",
  extension_interface: "outline",
  // grants
  allow: "success",
  deny: "danger",
  require_approval: "warning",
};

export function statusTone(status: string | null | undefined): BadgeTone {
  if (!status) return "neutral";
  return TONES[status] ?? "neutral";
}

const LABELS: Record<string, string> = {
  VERIFIED_SUCCESS: "Verified success",
  APPROVAL_REQUIRED: "Approval required",
  QUEUED: "Queued",
  RUNNING: "Running",
  FAILED: "Failed",
  UNKNOWN: "Unknown",
  budget_exceeded: "Budget exceeded",
  awaiting_approval: "Awaiting approval",
  extension_interface: "Extension interface",
  require_approval: "Require approval",
};

export function statusLabel(status: string): string {
  return LABELS[status] ?? status.replace(/_/g, " ");
}

export const LIVE_STATUSES = new Set(["QUEUED", "RUNNING", "queued", "running", "testing"]);

export const TERMINAL_JOB_STATUSES = new Set(["completed", "failed", "cancelled", "budget_exceeded"]);

export function isJobActive(status: string | null | undefined): boolean {
  return status === "queued" || status === "running";
}
