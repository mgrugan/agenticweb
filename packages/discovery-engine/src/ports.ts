import type {
  DataProvenance,
  DiscoveryJobRequest,
  DiscoveryJobStatus,
  DiscoveryStage,
  EvidenceType,
  ExecutionStatus,
  FailureClass,
  SchemaLite,
  SideEffect,
  WorkflowDefinition,
} from "@iae/shared-types";

export interface DiscoveryServiceRecord {
  id: string;
  orgId: string;
  slug: string;
  name: string;
  category: string;
  baseUrl: string;
  specUrl: string | null;
  targetType: string;
  authorized: boolean;
  allowedDomains: string[];
  sandbox: boolean;
  approvedSelectors: string[];
  rateLimitPerMinute: number;
}

export interface DiscoveryJobRecord {
  id: string;
  orgId: string;
  serviceId: string;
  status: DiscoveryJobStatus;
  config: DiscoveryJobRequest;
  costUsd: number;
}

export interface JobPatch {
  status?: DiscoveryJobStatus;
  stage?: DiscoveryStage;
  progress?: number;
  tokensIn?: number;
  tokensOut?: number;
  modelCalls?: number;
  costUsd?: number;
  candidatesFound?: number;
  candidatesVerified?: number;
  candidatesRejected?: number;
  actionsPublished?: number;
  error?: string | null;
  startedAt?: Date;
  finishedAt?: Date;
  provider?: string;
  model?: string;
}

export interface CandidateRecord {
  actionKey: string;
  name: string;
  description: string;
  status: "proposed" | "compiled" | "testing" | "verified" | "rejected" | "published" | "awaiting_approval";
  sideEffect: SideEffect;
  workflow: WorkflowDefinition | null;
  validation: { attempts: number; successes: number; wilsonLower: number | null; issues: string[] };
  rejectionReason: string | null;
  priorityScore: number | null;
  costUsd: number;
}

export interface ValidationRun {
  status: ExecutionStatus;
  durationMs: number;
  costUsd: number;
  failureClass: FailureClass | null;
  evidence: Array<{ type: EvidenceType; confirmed: boolean; details?: Record<string, unknown> }>;
  inputs: Record<string, unknown>;
  output: unknown;
}

export interface PublishRequest {
  orgId: string;
  jobId: string;
  candidateId: string;
  serviceId: string;
  actionKey: string;
  name: string;
  category: string;
  description: string;
  inputSchema: SchemaLite;
  outputSchema: SchemaLite | null;
  sideEffect: SideEffect;
  executionMethod: "cached_workflow" | "browser_workflow";
  verificationMethod: EvidenceType;
  workflow: WorkflowDefinition;
  hash: string;
  validationRuns: ValidationRun[];
  discoveryCostUsd: number;
  provenance: DataProvenance;
  /** Repair or replacement of an existing active workflow: requires human approval. */
  forceApproval: boolean;
}

export interface PublishResult {
  actionId: string;
  workflowId: string;
  version: number;
  status: "active" | "candidate" | "unchanged";
  approvalId: string | null;
}

export interface DiscoveryStore {
  loadJob(jobId: string): Promise<{ job: DiscoveryJobRecord; service: DiscoveryServiceRecord } | null>;
  updateJob(jobId: string, patch: JobPatch, log?: { level: "info" | "warn" | "error"; message: string }): Promise<void>;
  isCancelRequested(jobId: string): Promise<boolean>;
  saveCandidate(orgId: string, jobId: string, c: CandidateRecord): Promise<string>;
  updateCandidate(id: string, patch: Partial<CandidateRecord>): Promise<void>;
  recordUsage(u: { orgId: string; jobId: string; provider: string; model: string; purpose: string; tokensIn: number; tokensOut: number; costUsd: number; provenance: DataProvenance }): Promise<void>;
  /** Spend already recorded today for the org (global daily budget enforcement). */
  spentTodayUsd(orgId: string): Promise<number>;
  publish(req: PublishRequest): Promise<PublishResult>;
  markCandidatePublished(candidateId: string, res: PublishResult): Promise<void>;
  actionKeyById(orgId: string, actionId: string): Promise<string | null>;
  /** Existing demand/value estimates for keys (optimisation inputs). */
  actionEstimates(orgId: string, keys: string[]): Promise<Record<string, { demand: number; value: number; currentSuccess: number | null }>>;
}
