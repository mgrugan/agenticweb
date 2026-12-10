import { z } from "zod";
import {
  ActionStatus,
  CandidateStatus,
  DataProvenance,
  DiscoveryJobStatus,
  DiscoveryMode,
  DiscoveryStage,
  EvidenceType,
  ExecutionEnvironment,
  ExecutionStatus,
  ExecutionStrategy,
  FailureClass,
  ModelProviderId,
  SideEffect,
  TargetType,
} from "./enums.js";
import { SchemaLiteZ } from "./schema-lite.js";

/* ----------------------------------------------------------------------------
 * Requests
 * -------------------------------------------------------------------------- */

export const ExecutionRequestZ = z
  .object({
    action: z.string().min(1).max(200),
    service: z.string().min(1).max(100).optional(),
    inputs: z.record(z.unknown()).default({}),
    constraints: z
      .object({
        maxCost: z.number().nonnegative().max(100).optional(),
        timeoutMs: z.number().int().min(100).max(120_000).optional(),
        environment: ExecutionEnvironment.optional(),
        strategy: ExecutionStrategy.optional(),
        latencyWeight: z.number().nonnegative().optional(),
        /** For read-only actions: accept a result this many seconds old instead of calling the site again. 0 always calls the site. */
        maxAgeSeconds: z.number().int().min(0).max(300).optional(),
      })
      .strict()
      .default({}),
    idempotencyKey: z.string().min(8).max(200).optional(),
    /** Token issued by a human approver for sensitive operations. */
    approvalId: z.string().optional(),
  })
  .strict();
export type ExecutionRequest = z.infer<typeof ExecutionRequestZ>;
export type ExecutionRequestInput = z.input<typeof ExecutionRequestZ>;

/** One call for a whole question: Tesseract splits it into parts, finds an action for each and runs them together. */
export const AskRequestZ = z
  .object({
    question: z.string().min(3).max(500),
    /** false only finds the actions and does not run them. */
    run: z.boolean().default(true),
    /** Accept results this many seconds old (default 30). 0 always calls the sites. */
    maxAgeSeconds: z.number().int().min(0).max(300).optional(),
  })
  .strict();
export type AskRequest = z.infer<typeof AskRequestZ>;

export interface AskActionDTO {
  key: string;
  name: string;
  description: string;
  site: string;
  needsInput: boolean;
  inputSchema: unknown;
}
export interface AskPartDTO {
  /** The words this part of the question was looked up with. */
  query: string;
  /** The action that was run for this part, or null when none could be run without more input. */
  action: AskActionDTO | null;
  status: string | null;
  output: unknown;
  error: string | null;
  executionId: string | null;
  /** True when the result was reused from a recent identical call. */
  cached: boolean;
  ageMs: number;
  /** Other matching actions, for when the one that ran does not fit or inputs are needed. */
  alternatives: AskActionDTO[];
}
export interface AskResponseDTO {
  question: string;
  parts: AskPartDTO[];
  ms: number;
}

export const DiscoveryJobRequestZ = z
  .object({
    serviceId: z.string().min(1).max(100),
    target: z
      .object({ type: TargetType, url: z.string().url() })
      .strict()
      .optional(),
    depth: z.number().int().min(1).max(5).default(2),
    maxComputeBudgetUsd: z.number().positive().max(1000).default(1),
    maxCandidates: z.number().int().min(1).max(200).default(25),
    modelProvider: ModelProviderId.default("deterministic"),
    model: z.string().max(100).optional(),
    parallelWorkers: z.number().int().min(1).max(32).default(4),
    minValidation: z
      .object({
        minSamples: z.number().int().min(1).max(1000).default(5),
        minWilsonLowerBound: z.number().min(0).max(1).default(0.5),
      })
      .strict()
      .default({}),
    mode: DiscoveryMode.default("sandbox"),
    reason: z.enum(["initial", "repair", "priority"]).default("initial"),
    repairOfActionId: z.string().optional(),
  })
  .strict();
export type DiscoveryJobRequest = z.infer<typeof DiscoveryJobRequestZ>;
export type DiscoveryJobRequestInput = z.input<typeof DiscoveryJobRequestZ>;

export const ActionSearchRequestZ = z
  .object({
    query: z.string().max(500).default(""),
    service: z.string().optional(),
    category: z.string().optional(),
    status: ActionStatus.optional(),
    /** "any" is a quick lookup: actions matching any of the words, best first, hand-checked sites preferred, no total. */
    match: z.enum(["all", "any"]).optional(),
    limit: z.number().int().min(1).max(200).default(50),
    offset: z.number().int().min(0).default(0),
  })
  .strict();
export type ActionSearchRequest = z.infer<typeof ActionSearchRequestZ>;

/* ----------------------------------------------------------------------------
 * DTOs
 * -------------------------------------------------------------------------- */

export interface ReliabilityDTO {
  successes: number;
  failures: number;
  unknown: number;
  total: number;
  successRate: number | null;
  wilsonLower: number | null;
  wilsonUpper: number | null;
}

export interface ServiceDTO {
  id: string;
  slug: string;
  name: string;
  category: string;
  baseUrl: string;
  specUrl: string | null;
  targetType: string;
  authorized: boolean;
  authorizationNote: string | null;
  allowedDomains: string[];
  sandbox: boolean;
  actionCount: number;
  provenance: DataProvenance;
  createdAt: string;
}

export interface ActionDTO {
  id: string;
  key: string; // e.g. commerce.orders.track
  serviceId: string;
  serviceSlug: string;
  name: string;
  category: string;
  description: string;
  inputSchema: z.infer<typeof SchemaLiteZ>;
  outputSchema: z.infer<typeof SchemaLiteZ> | null;
  requiredPermissions: string[];
  executionMethod: ExecutionStrategy;
  sideEffect: SideEffect;
  status: ActionStatus;
  currentVersion: number | null;
  currentWorkflowId: string | null;
  verificationMethod: EvidenceType;
  lastValidatedAt: string | null;
  executionCount: number;
  avgLatencyMs: number | null;
  avgCostUsd: number | null;
  production: ReliabilityDTO;
  sandbox: ReliabilityDTO;
  confidence: number;
  provenance: DataProvenance;
  createdAt: string;
}

export interface WorkflowVersionDTO {
  id: string;
  actionId: string;
  version: number;
  status: "candidate" | "active" | "superseded" | "disabled" | "rejected";
  definition: unknown;
  hash: string;
  createdBy: string;
  approvedBy: string | null;
  parentVersionId: string | null;
  createdAt: string;
  production: ReliabilityDTO;
  sandbox: ReliabilityDTO;
}

export interface ActionDetailDTO extends ActionDTO {
  workflows: WorkflowVersionDTO[];
  recentExecutions: ExecutionDTO[];
  performance: Array<{ day: string; executions: number; successes: number; avgLatencyMs: number; avgCostUsd: number }>;
}

export interface EvidenceDTO {
  type: EvidenceType;
  confirmed: boolean;
  details?: Record<string, unknown>;
}

export interface ExecutionReceipt {
  executionId: string;
  actionId: string;
  actionKey: string;
  workflowVersion: number | null;
  status: ExecutionStatus;
  strategy: ExecutionStrategy;
  environment: z.infer<typeof ExecutionEnvironment>;
  executionCost: number;
  estimatedCost: number;
  durationMs: number;
  attempts: number;
  modelCalls: number;
  evidence: EvidenceDTO[];
  failureClass: z.infer<typeof FailureClass> | null;
  error: string | null;
  idempotencyKey: string | null;
  receiptHash: string;
  issuedAt: string;
}

export interface ExecutionDTO {
  id: string;
  actionId: string;
  actionKey: string;
  agentId: string | null;
  workflowVersion: number | null;
  status: ExecutionStatus;
  strategy: ExecutionStrategy;
  environment: z.infer<typeof ExecutionEnvironment>;
  costUsd: number;
  durationMs: number | null;
  failureClass: z.infer<typeof FailureClass> | null;
  error: string | null;
  output: unknown;
  provenance: DataProvenance;
  createdAt: string;
}

export interface ExecutionResultDTO {
  execution: ExecutionDTO;
  receipt: ExecutionReceipt | null;
  output: unknown;
  /** True when a read-only result was reused from a recent identical call instead of calling the site again. */
  cached?: boolean;
  /** How old a reused result is. */
  ageMs?: number;
}

export interface DiscoveryCandidateDTO {
  id: string;
  jobId: string;
  actionKey: string;
  name: string;
  description: string;
  status: CandidateStatus;
  sideEffect: SideEffect;
  workflow: unknown;
  validation: {
    attempts: number;
    successes: number;
    wilsonLower: number | null;
    issues: string[];
  };
  rejectionReason: string | null;
  priorityScore: number | null;
  costUsd: number;
  createdAt: string;
}

export interface DiscoveryJobDTO {
  id: string;
  serviceId: string;
  serviceSlug: string;
  status: DiscoveryJobStatus;
  stage: DiscoveryStage;
  progress: number;
  config: DiscoveryJobRequest;
  provider: string;
  model: string | null;
  tokensIn: number;
  tokensOut: number;
  modelCalls: number;
  costUsd: number;
  budgetUsd: number;
  candidatesFound: number;
  candidatesVerified: number;
  candidatesRejected: number;
  actionsPublished: number;
  error: string | null;
  log: Array<{ at: string; level: "info" | "warn" | "error"; message: string }>;
  workerId: string | null;
  provenance: DataProvenance;
  createdAt: string;
  startedAt: string | null;
  finishedAt: string | null;
  candidates?: DiscoveryCandidateDTO[];
}

export interface TimeseriesPoint {
  bucket: string;
  [series: string]: number | string | null;
}

export interface AnalyticsDTO {
  generatedAt: string;
  provenanceNote: string;
  totals: {
    verifiedActions: number;
    indexedServices: number;
    totalExecutions: number;
    verifiedSuccessRate: number | null;
    verifiedSuccessWilsonLower: number | null;
    avgExecutionCostUsd: number | null;
    estimatedComputeSavingsUsd: number | null;
    activeWorkers: number;
    queuedDiscoveryJobs: number;
    failedWorkflows: number;
    discoverySpendUsd: number;
    costPerVerifiedCapabilityUsd: number | null;
    costPerSuccessfulExecutionUsd: number | null;
  };
  series: {
    verifiedCapabilities: TimeseriesPoint[];
    executionVolume: TimeseriesPoint[];
    costPerSuccess: TimeseriesPoint[];
    discoverySpend: TimeseriesPoint[];
    successRate: TimeseriesPoint[];
    discoveryThroughput: TimeseriesPoint[];
  };
  scaling: {
    points: Array<{ cumulativeSpendUsd: number; verifiedCapabilities: number; usefulCapabilities: number }>;
    fit: { status: "insufficient_data" | "fitted"; minPoints: number; exponent?: number; coefficient?: number; r2?: number };
  };
  amortization: Array<{
    actionKey: string;
    executions: number;
    rawAgentCostUsd: number;
    compiledExecutionCostUsd: number;
    discoveryCostUsd: number;
    maintenanceCostUsd: number;
    savingsUsd: number;
    breakEvenExecutions: number | null;
  }>;
  priorities: Array<{ actionKey: string; score: number; demand: number; deltaP: number; value: number; discoveryCost: number; maintenanceCost: number }>;
  provenanceBreakdown: Record<string, number>;
}

export interface WorkerDTO {
  id: string;
  hostname: string;
  status: "idle" | "busy" | "offline" | "draining";
  concurrency: number;
  activeJobs: number;
  processedJobs: number;
  failedJobs: number;
  lastHeartbeatAt: string;
  startedAt: string;
  healthy: boolean;
}

export interface ComputeStatusDTO {
  generatedAt: string;
  workers: WorkerDTO[];
  activeWorkers: number;
  availableSlots: number;
  queues: Record<string, { waiting: number; active: number; delayed: number; failed: number; completed: number }>;
  redisConnected: boolean;
  budgets: {
    globalDailyUsd: number;
    spentTodayUsd: number;
    perJobDefaultUsd: number;
  };
  tokens: { in: number; out: number; last24hIn: number; last24hOut: number };
  inferenceSpendUsd: number;
  throughput: TimeseriesPoint[];
}

export interface BenchmarkRunDTO {
  id: string;
  createdAt: string;
  provider: string;
  provenance: DataProvenance;
  tasks: number;
  results: Array<{
    strategy: "raw_ai" | "cached_workflow" | "direct_api";
    attempts: number;
    verifiedSuccesses: number;
    totalCostUsd: number;
    costPerSuccessUsd: number | null;
    avgLatencyMs: number;
    p95LatencyMs: number;
    modelCalls: number;
    workflowReuseRate: number;
    recoveredFailures: number;
  }>;
}

export interface ApprovalDTO {
  id: string;
  executionId: string | null;
  actionKey: string;
  reason: string;
  status: "pending" | "approved" | "rejected";
  requestedAt: string;
  decidedAt: string | null;
  decidedBy: string | null;
}

export interface PermissionGrantDTO {
  id: string;
  agentId: string | null;
  agentName: string | null;
  actionPattern: string;
  effect: "allow" | "deny" | "require_approval";
  environment: "sandbox" | "production" | "any";
  createdAt: string;
}

export interface AgentDTO {
  id: string;
  name: string;
  description: string | null;
  createdAt: string;
  apiKeys: Array<{ id: string; prefix: string; scopes: string[]; createdAt: string; lastUsedAt: string | null; revokedAt: string | null }>;
}

export interface AuditLogDTO {
  id: string;
  actor: string;
  action: string;
  resource: string;
  outcome: string;
  details: Record<string, unknown>;
  createdAt: string;
}

export interface IntegrationDTO {
  id: string;
  protocol: string;
  name: string;
  status: "implemented" | "extension_interface";
  description: string;
  configured: boolean;
}

export interface Paginated<T> {
  items: T[];
  total: number;
  limit: number;
  offset: number;
}

export interface ApiErrorBody {
  error: { code: string; message: string; details?: unknown };
}
