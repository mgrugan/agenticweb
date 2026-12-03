import { z } from "zod";

/** Execution lifecycle statuses. UNKNOWN is used whenever an outcome cannot be verified. */
export const ExecutionStatus = z.enum([
  "QUEUED",
  "RUNNING",
  "VERIFIED_SUCCESS",
  "FAILED",
  "UNKNOWN",
  "APPROVAL_REQUIRED",
]);
export type ExecutionStatus = z.infer<typeof ExecutionStatus>;
export const TERMINAL_EXECUTION_STATUSES: readonly ExecutionStatus[] = [
  "VERIFIED_SUCCESS",
  "FAILED",
  "UNKNOWN",
  "APPROVAL_REQUIRED",
];

/** Operational status of an action in the registry. */
export const ActionStatus = z.enum(["candidate", "active", "degraded", "disabled", "deprecated"]);
export type ActionStatus = z.infer<typeof ActionStatus>;

/** Execution strategies the route selector can choose between. */
export const ExecutionStrategy = z.enum([
  "direct_api",
  "cached_workflow",
  "mcp_tool",
  "browser_workflow",
  "ai_exploration",
  "human_escalation",
]);
export type ExecutionStrategy = z.infer<typeof ExecutionStrategy>;

/** Side-effect classification. Irreversible operations are never auto-retried or autonomously executed. */
export const SideEffect = z.enum(["read", "write_reversible", "write_irreversible"]);
export type SideEffect = z.infer<typeof SideEffect>;

export const ExecutionEnvironment = z.enum(["sandbox", "production"]);
export type ExecutionEnvironment = z.infer<typeof ExecutionEnvironment>;

export const FailureClass = z.enum([
  "transient",
  "structural",
  "policy",
  "validation",
  "timeout",
  "budget",
  "rate_limited",
  "unknown",
]);
export type FailureClass = z.infer<typeof FailureClass>;

export const EvidenceType = z.enum([
  "provider_response",
  "schema_validation",
  "state_change",
  "confirmation_id",
  "follow_up_request",
  "none",
]);
export type EvidenceType = z.infer<typeof EvidenceType>;

export const DiscoveryJobStatus = z.enum([
  "queued",
  "running",
  "completed",
  "failed",
  "cancelled",
  "budget_exceeded",
]);
export type DiscoveryJobStatus = z.infer<typeof DiscoveryJobStatus>;

export const DiscoveryStage = z.enum([
  "authorize",
  "inspect",
  "identify",
  "describe",
  "generate",
  "test",
  "verify",
  "publish",
  "done",
]);
export type DiscoveryStage = z.infer<typeof DiscoveryStage>;

export const CandidateStatus = z.enum([
  "proposed",
  "compiled",
  "testing",
  "verified",
  "rejected",
  "published",
  "awaiting_approval",
]);
export type CandidateStatus = z.infer<typeof CandidateStatus>;

export const TargetType = z.enum(["openapi", "website", "mcp"]);
export type TargetType = z.infer<typeof TargetType>;

export const DiscoveryMode = z.enum(["read_only", "sandbox"]);
export type DiscoveryMode = z.infer<typeof DiscoveryMode>;

export const ApiScope = z.enum([
  "actions:read",
  "actions:execute",
  "discovery:read",
  "discovery:write",
  "workflows:write",
  "analytics:read",
  "admin",
]);
export type ApiScope = z.infer<typeof ApiScope>;

/** Where a number came from. Seeded demo data and deterministic-provider runs are always labelled. */
export const DataProvenance = z.enum(["live", "deterministic", "seeded_demo"]);
export type DataProvenance = z.infer<typeof DataProvenance>;

export const ModelProviderId = z.enum(["deterministic", "anthropic"]);
export type ModelProviderId = z.infer<typeof ModelProviderId>;
