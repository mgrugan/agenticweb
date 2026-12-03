import type {
  DataProvenance,
  EvidenceType,
  ExecutionEnvironment,
  ExecutionReceipt,
  ExecutionRequest,
  ExecutionResultDTO,
  ExecutionStatus,
  ExecutionStrategy,
  FailureClass,
  SchemaLite,
  SideEffect,
  WorkflowDefinition,
} from "@iae/shared-types";
import type { PermissionGrant } from "@iae/policy-engine";

export interface Principal {
  orgId: string;
  agentId: string | null;
  actor: string;
  scopes: string[];
}

export interface StrategyStats {
  successes: number;
  total: number;
  avgLatencyMs: number | null;
  avgCostUsd: number | null;
}

export interface ResolvedAction {
  id: string;
  key: string;
  description: string;
  status: string;
  sideEffect: SideEffect;
  inputSchema: SchemaLite;
  outputSchema: SchemaLite | null;
  valueEstimateUsd: number;
  rawAgentCostUsd: number;
  service: {
    id: string;
    slug: string;
    baseUrl: string;
    sandbox: boolean;
    authorized: boolean;
    rateLimitPerMinute: number;
    approvedSelectors: string[];
  };
  workflow: { id: string; version: number; definition: WorkflowDefinition; status: string } | null;
  stats: Partial<Record<ExecutionStrategy, StrategyStats>>;
  provenance: DataProvenance;
}

export interface NewExecution {
  orgId: string;
  agentId: string | null;
  actionId: string;
  workflowVersionId: string | null;
  workflowVersion: number | null;
  strategy: ExecutionStrategy;
  environment: ExecutionEnvironment;
  inputs: Record<string, unknown>;
  estimatedCostUsd: number;
  idempotencyKey: string | null;
  source: string;
  provenance: DataProvenance;
  status: ExecutionStatus;
}

export interface CompletedExecution {
  status: ExecutionStatus;
  output: unknown;
  costUsd: number;
  durationMs: number;
  attempts: number;
  modelCalls: number;
  failureClass: FailureClass | null;
  error: string | null;
  receipt: ExecutionReceipt | null;
  evidence: Array<{ type: EvidenceType; confirmed: boolean; details?: Record<string, unknown> }>;
  usage?: { provider: string; model: string; tokensIn: number; tokensOut: number; costUsd: number; provenance: DataProvenance } | null;
}

export interface OutcomeRecord {
  orgId: string;
  actionId: string;
  workflowVersionId: string | null;
  strategy: ExecutionStrategy;
  environment: ExecutionEnvironment;
  status: ExecutionStatus;
  failureClass: FailureClass | null;
}

export interface ExecutionStore {
  resolveAction(orgId: string, action: string, service?: string): Promise<ResolvedAction | null>;
  findByIdempotencyKey(orgId: string, agentId: string | null, key: string): Promise<ExecutionResultDTO | null>;
  getGrants(orgId: string, agentId: string | null): Promise<PermissionGrant[]>;
  /** Atomically consume an approved, unused approval for this action. */
  consumeApproval(orgId: string, approvalId: string, actionId: string): Promise<boolean>;
  createApproval(input: { orgId: string; actionId: string; agentId: string | null; executionId: string; reason: string; request: ExecutionRequest }): Promise<string>;
  createExecution(rec: NewExecution): Promise<string>;
  completeExecution(id: string, orgId: string, done: CompletedExecution): Promise<void>;
  /** Update reliability/confidence; returns whether the workflow was disabled as a result. */
  recordOutcome(o: OutcomeRecord): Promise<{ disabled: boolean; reason: string | null }>;
  loadExecution(orgId: string, id: string): Promise<ExecutionResultDTO | null>;
  audit(orgId: string, actor: string, action: string, resource: string, outcome: string, details?: Record<string, unknown>): Promise<void>;
}

export interface RepairScheduler {
  scheduleRepair(orgId: string, actionId: string, reason: string): Promise<void>;
}
