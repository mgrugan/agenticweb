import { sql } from "drizzle-orm";
import {
  boolean,
  doublePrecision,
  index,
  integer,
  jsonb,
  pgTable,
  text,
  timestamp,
  uniqueIndex,
  uuid,
} from "drizzle-orm/pg-core";

const id = () => uuid("id").primaryKey().defaultRandom();
const createdAt = () => timestamp("created_at", { withTimezone: true }).notNull().defaultNow();
const updatedAt = () => timestamp("updated_at", { withTimezone: true }).notNull().defaultNow();
const orgRef = () =>
  uuid("org_id")
    .notNull()
    .references(() => organizations.id, { onDelete: "cascade" });

/* ------------------------------------------------------------------ tenancy */

export const organizations = pgTable("organizations", {
  id: id(),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  /** Org-level configuration: budgets, optimisation parameters, thresholds. */
  settings: jsonb("settings").$type<Record<string, unknown>>().notNull().default({}),
  createdAt: createdAt(),
});

export const users = pgTable(
  "users",
  {
    id: id(),
    orgId: orgRef(),
    email: text("email").notNull(),
    name: text("name").notNull(),
    role: text("role").notNull().default("member"),
    createdAt: createdAt(),
  },
  (t) => [uniqueIndex("users_org_email_uq").on(t.orgId, t.email)],
);

export const agents = pgTable(
  "agents",
  {
    id: id(),
    orgId: orgRef(),
    name: text("name").notNull(),
    description: text("description"),
    createdAt: createdAt(),
  },
  (t) => [uniqueIndex("agents_org_name_uq").on(t.orgId, t.name)],
);

export const apiKeys = pgTable(
  "api_keys",
  {
    id: id(),
    orgId: orgRef(),
    agentId: uuid("agent_id").references(() => agents.id, { onDelete: "cascade" }),
    userId: uuid("user_id").references(() => users.id, { onDelete: "cascade" }),
    name: text("name").notNull(),
    prefix: text("prefix").notNull(),
    /** SHA-256 of the full key. Plaintext keys are never stored. */
    keyHash: text("key_hash").notNull().unique(),
    scopes: text("scopes").array().notNull(),
    createdAt: createdAt(),
    lastUsedAt: timestamp("last_used_at", { withTimezone: true }),
    revokedAt: timestamp("revoked_at", { withTimezone: true }),
  },
  (t) => [index("api_keys_org_idx").on(t.orgId), index("api_keys_prefix_idx").on(t.prefix)],
);

/* ------------------------------------------------------------- credentials */

/** Encrypted credential vault (AES-256-GCM). Ciphertext never leaves the backend. */
export const credentials = pgTable(
  "credentials",
  {
    id: id(),
    orgId: orgRef(),
    serviceId: uuid("service_id").references(() => services.id, { onDelete: "cascade" }),
    name: text("name").notNull(),
    kind: text("kind").notNull().default("api_key"),
    ciphertext: text("ciphertext").notNull(),
    iv: text("iv").notNull(),
    authTag: text("auth_tag").notNull(),
    keyVersion: integer("key_version").notNull().default(1),
    createdAt: createdAt(),
  },
  (t) => [uniqueIndex("credentials_org_name_uq").on(t.orgId, t.name)],
);

/* ---------------------------------------------------------------- registry */

export const services = pgTable(
  "services",
  {
    id: id(),
    orgId: orgRef(),
    slug: text("slug").notNull(),
    name: text("name").notNull(),
    category: text("category").notNull(),
    baseUrl: text("base_url").notNull(),
    specUrl: text("spec_url"),
    targetType: text("target_type").notNull().default("openapi"),
    /** Explicit authorisation is required before any discovery or execution. */
    authorized: boolean("authorized").notNull().default(false),
    authorizationNote: text("authorization_note"),
    allowedDomains: text("allowed_domains").array().notNull().default(sql`'{}'::text[]`),
    sandbox: boolean("sandbox").notNull().default(true),
    approvedSelectors: jsonb("approved_selectors").$type<string[]>().notNull().default([]),
    rateLimitPerMinute: integer("rate_limit_per_minute").notNull().default(120),
    provenance: text("provenance").notNull().default("live"),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
  },
  (t) => [uniqueIndex("services_org_slug_uq").on(t.orgId, t.slug)],
);

export const actions = pgTable(
  "actions",
  {
    id: id(),
    orgId: orgRef(),
    serviceId: uuid("service_id")
      .notNull()
      .references(() => services.id, { onDelete: "cascade" }),
    key: text("key").notNull(),
    name: text("name").notNull(),
    category: text("category").notNull(),
    description: text("description").notNull(),
    inputSchema: jsonb("input_schema").notNull(),
    outputSchema: jsonb("output_schema"),
    requiredPermissions: text("required_permissions").array().notNull().default(sql`'{}'::text[]`),
    executionMethod: text("execution_method").notNull().default("cached_workflow"),
    sideEffect: text("side_effect").notNull().default("read"),
    status: text("status").notNull().default("candidate"),
    currentWorkflowId: uuid("current_workflow_id"),
    verificationMethod: text("verification_method").notNull().default("provider_response"),
    lastValidatedAt: timestamp("last_validated_at", { withTimezone: true }),
    /** Operational confidence in [0,1]; reduced on failures, restored on verified successes. */
    confidence: doublePrecision("confidence").notNull().default(0.5),
    consecutiveFailures: integer("consecutive_failures").notNull().default(0),
    /** Optimisation inputs (configurable, conservative defaults). */
    demandEstimate: doublePrecision("demand_estimate").notNull().default(10),
    valueEstimateUsd: doublePrecision("value_estimate_usd").notNull().default(0.05),
    rawAgentCostUsd: doublePrecision("raw_agent_cost_usd").notNull().default(0.04),
    provenance: text("provenance").notNull().default("live"),
    /**
     * Keyword search document. A pgvector `embedding vector(1536)` column can be added
     * alongside this in a later migration without changing the search API.
     */
    searchText: text("search_text").notNull().default(""),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
  },
  (t) => [
    uniqueIndex("actions_org_key_uq").on(t.orgId, t.key),
    index("actions_service_idx").on(t.serviceId),
    index("actions_status_idx").on(t.orgId, t.status),
    index("actions_search_idx").using("gin", sql`to_tsvector('english', ${t.searchText})`),
  ],
);

export const workflowVersions = pgTable(
  "workflow_versions",
  {
    id: id(),
    orgId: orgRef(),
    actionId: uuid("action_id")
      .notNull()
      .references(() => actions.id, { onDelete: "cascade" }),
    version: integer("version").notNull(),
    /** candidate | active | superseded | disabled | rejected. Definitions are immutable. */
    status: text("status").notNull().default("candidate"),
    definition: jsonb("definition").notNull(),
    hash: text("hash").notNull(),
    createdBy: text("created_by").notNull(),
    approvedBy: text("approved_by"),
    parentVersionId: uuid("parent_version_id"),
    discoveryJobId: uuid("discovery_job_id"),
    provenance: text("provenance").notNull().default("live"),
    createdAt: createdAt(),
  },
  (t) => [uniqueIndex("workflow_versions_action_version_uq").on(t.actionId, t.version), index("workflow_versions_action_idx").on(t.actionId)],
);

export const workflowSteps = pgTable(
  "workflow_steps",
  {
    id: id(),
    workflowVersionId: uuid("workflow_version_id")
      .notNull()
      .references(() => workflowVersions.id, { onDelete: "cascade" }),
    ordinal: integer("ordinal").notNull(),
    stepType: text("step_type").notNull(),
    definition: jsonb("definition").notNull(),
  },
  (t) => [uniqueIndex("workflow_steps_version_ordinal_uq").on(t.workflowVersionId, t.ordinal)],
);

/* --------------------------------------------------------------- discovery */

export const discoveryJobs = pgTable(
  "discovery_jobs",
  {
    id: id(),
    orgId: orgRef(),
    serviceId: uuid("service_id")
      .notNull()
      .references(() => services.id, { onDelete: "cascade" }),
    status: text("status").notNull().default("queued"),
    stage: text("stage").notNull().default("authorize"),
    progress: doublePrecision("progress").notNull().default(0),
    config: jsonb("config").notNull(),
    provider: text("provider").notNull(),
    model: text("model"),
    tokensIn: integer("tokens_in").notNull().default(0),
    tokensOut: integer("tokens_out").notNull().default(0),
    modelCalls: integer("model_calls").notNull().default(0),
    costUsd: doublePrecision("cost_usd").notNull().default(0),
    budgetUsd: doublePrecision("budget_usd").notNull(),
    candidatesFound: integer("candidates_found").notNull().default(0),
    candidatesVerified: integer("candidates_verified").notNull().default(0),
    candidatesRejected: integer("candidates_rejected").notNull().default(0),
    actionsPublished: integer("actions_published").notNull().default(0),
    cancelRequested: boolean("cancel_requested").notNull().default(false),
    error: text("error"),
    log: jsonb("log").$type<Array<{ at: string; level: "info" | "warn" | "error"; message: string }>>().notNull().default([]),
    workerId: text("worker_id"),
    /** Lease used to guarantee a single worker processes a job at a time. */
    leaseExpiresAt: timestamp("lease_expires_at", { withTimezone: true }),
    reason: text("reason").notNull().default("initial"),
    repairOfActionId: uuid("repair_of_action_id"),
    provenance: text("provenance").notNull().default("live"),
    createdAt: createdAt(),
    startedAt: timestamp("started_at", { withTimezone: true }),
    finishedAt: timestamp("finished_at", { withTimezone: true }),
  },
  (t) => [index("discovery_jobs_org_status_idx").on(t.orgId, t.status), index("discovery_jobs_service_idx").on(t.serviceId)],
);

export const discoveryCandidates = pgTable(
  "discovery_candidates",
  {
    id: id(),
    orgId: orgRef(),
    jobId: uuid("job_id")
      .notNull()
      .references(() => discoveryJobs.id, { onDelete: "cascade" }),
    actionKey: text("action_key").notNull(),
    name: text("name").notNull(),
    description: text("description").notNull(),
    status: text("status").notNull().default("proposed"),
    sideEffect: text("side_effect").notNull().default("read"),
    workflow: jsonb("workflow"),
    validation: jsonb("validation")
      .$type<{ attempts: number; successes: number; wilsonLower: number | null; issues: string[] }>()
      .notNull()
      .default({ attempts: 0, successes: 0, wilsonLower: null, issues: [] }),
    rejectionReason: text("rejection_reason"),
    priorityScore: doublePrecision("priority_score"),
    costUsd: doublePrecision("cost_usd").notNull().default(0),
    publishedActionId: uuid("published_action_id"),
    publishedWorkflowId: uuid("published_workflow_id"),
    createdAt: createdAt(),
  },
  (t) => [index("discovery_candidates_job_idx").on(t.jobId)],
);

/* --------------------------------------------------------------- execution */

export const executions = pgTable(
  "executions",
  {
    id: id(),
    orgId: orgRef(),
    agentId: uuid("agent_id").references(() => agents.id, { onDelete: "set null" }),
    actionId: uuid("action_id")
      .notNull()
      .references(() => actions.id, { onDelete: "cascade" }),
    workflowVersionId: uuid("workflow_version_id").references(() => workflowVersions.id, { onDelete: "set null" }),
    workflowVersion: integer("workflow_version"),
    status: text("status").notNull().default("QUEUED"),
    strategy: text("strategy").notNull(),
    environment: text("environment").notNull().default("sandbox"),
    inputs: jsonb("inputs").notNull().default({}),
    output: jsonb("output"),
    costUsd: doublePrecision("cost_usd").notNull().default(0),
    estimatedCostUsd: doublePrecision("estimated_cost_usd").notNull().default(0),
    durationMs: integer("duration_ms"),
    attempts: integer("attempts").notNull().default(0),
    modelCalls: integer("model_calls").notNull().default(0),
    failureClass: text("failure_class"),
    error: text("error"),
    idempotencyKey: text("idempotency_key"),
    /** api | discovery | benchmark | repair | seed */
    source: text("source").notNull().default("api"),
    provenance: text("provenance").notNull().default("live"),
    createdAt: createdAt(),
    finishedAt: timestamp("finished_at", { withTimezone: true }),
  },
  (t) => [
    index("executions_org_created_idx").on(t.orgId, t.createdAt),
    index("executions_action_idx").on(t.actionId, t.createdAt),
    index("executions_workflow_idx").on(t.workflowVersionId),
    uniqueIndex("executions_idempotency_uq").on(t.orgId, t.agentId, t.idempotencyKey),
  ],
);

export const executionReceipts = pgTable("execution_receipts", {
  id: id(),
  orgId: orgRef(),
  executionId: uuid("execution_id")
    .notNull()
    .unique()
    .references(() => executions.id, { onDelete: "cascade" }),
  receipt: jsonb("receipt").notNull(),
  receiptHash: text("receipt_hash").notNull(),
  createdAt: createdAt(),
});

export const verificationEvidence = pgTable(
  "verification_evidence",
  {
    id: id(),
    orgId: orgRef(),
    executionId: uuid("execution_id")
      .notNull()
      .references(() => executions.id, { onDelete: "cascade" }),
    type: text("type").notNull(),
    confirmed: boolean("confirmed").notNull(),
    details: jsonb("details").notNull().default({}),
    createdAt: createdAt(),
  },
  (t) => [index("verification_evidence_execution_idx").on(t.executionId)],
);

/* ---------------------------------------------------------- authorisation */

export const permissions = pgTable(
  "permissions",
  {
    id: id(),
    orgId: orgRef(),
    agentId: uuid("agent_id").references(() => agents.id, { onDelete: "cascade" }),
    /** Glob over action keys, e.g. "commerce.orders.*" */
    actionPattern: text("action_pattern").notNull(),
    effect: text("effect").notNull(), // allow | deny | require_approval
    environment: text("environment").notNull().default("any"),
    createdAt: createdAt(),
  },
  (t) => [index("permissions_org_agent_idx").on(t.orgId, t.agentId)],
);

export const approvals = pgTable(
  "approvals",
  {
    id: id(),
    orgId: orgRef(),
    executionId: uuid("execution_id").references(() => executions.id, { onDelete: "set null" }),
    actionId: uuid("action_id").references(() => actions.id, { onDelete: "cascade" }),
    agentId: uuid("agent_id").references(() => agents.id, { onDelete: "set null" }),
    subject: text("subject").notNull().default("execution"), // execution | workflow_publish
    subjectId: uuid("subject_id"),
    request: jsonb("request").notNull().default({}),
    reason: text("reason").notNull(),
    status: text("status").notNull().default("pending"),
    decidedBy: text("decided_by"),
    decidedAt: timestamp("decided_at", { withTimezone: true }),
    consumedAt: timestamp("consumed_at", { withTimezone: true }),
    createdAt: createdAt(),
  },
  (t) => [index("approvals_org_status_idx").on(t.orgId, t.status)],
);

export const auditLogs = pgTable(
  "audit_logs",
  {
    id: id(),
    orgId: orgRef(),
    actor: text("actor").notNull(),
    action: text("action").notNull(),
    resource: text("resource").notNull(),
    outcome: text("outcome").notNull(),
    details: jsonb("details").notNull().default({}),
    createdAt: createdAt(),
  },
  (t) => [index("audit_logs_org_created_idx").on(t.orgId, t.createdAt)],
);

/* ----------------------------------------------------------------- compute */

export const computeWorkers = pgTable("compute_workers", {
  id: text("id").primaryKey(),
  hostname: text("hostname").notNull(),
  status: text("status").notNull().default("idle"),
  concurrency: integer("concurrency").notNull(),
  activeJobs: integer("active_jobs").notNull().default(0),
  processedJobs: integer("processed_jobs").notNull().default(0),
  failedJobs: integer("failed_jobs").notNull().default(0),
  meta: jsonb("meta").notNull().default({}),
  lastHeartbeatAt: timestamp("last_heartbeat_at", { withTimezone: true }).notNull().defaultNow(),
  startedAt: timestamp("started_at", { withTimezone: true }).notNull().defaultNow(),
});

export const computeUsage = pgTable(
  "compute_usage",
  {
    id: id(),
    orgId: orgRef(),
    workerId: text("worker_id"),
    jobId: uuid("job_id"),
    executionId: uuid("execution_id"),
    provider: text("provider").notNull(),
    model: text("model").notNull(),
    purpose: text("purpose").notNull(),
    tokensIn: integer("tokens_in").notNull().default(0),
    tokensOut: integer("tokens_out").notNull().default(0),
    modelCalls: integer("model_calls").notNull().default(1),
    costUsd: doublePrecision("cost_usd").notNull().default(0),
    provenance: text("provenance").notNull().default("live"),
    createdAt: createdAt(),
  },
  (t) => [index("compute_usage_org_created_idx").on(t.orgId, t.createdAt)],
);

export const costRecords = pgTable(
  "cost_records",
  {
    id: id(),
    orgId: orgRef(),
    /** discovery | execution | maintenance | benchmark */
    category: text("category").notNull(),
    amountUsd: doublePrecision("amount_usd").notNull(),
    actionId: uuid("action_id"),
    jobId: uuid("job_id"),
    executionId: uuid("execution_id"),
    provenance: text("provenance").notNull().default("live"),
    createdAt: createdAt(),
  },
  (t) => [index("cost_records_org_created_idx").on(t.orgId, t.createdAt), index("cost_records_action_idx").on(t.actionId)],
);

export const integrationConfigs = pgTable(
  "integration_configs",
  {
    id: id(),
    orgId: orgRef(),
    protocol: text("protocol").notNull(),
    name: text("name").notNull(),
    config: jsonb("config").notNull().default({}),
    credentialId: uuid("credential_id").references(() => credentials.id, { onDelete: "set null" }),
    enabled: boolean("enabled").notNull().default(true),
    createdAt: createdAt(),
  },
  (t) => [uniqueIndex("integration_configs_org_name_uq").on(t.orgId, t.name)],
);

export const benchmarkRuns = pgTable("benchmark_runs", {
  id: id(),
  orgId: orgRef(),
  provider: text("provider").notNull(),
  provenance: text("provenance").notNull(),
  tasks: integer("tasks").notNull(),
  results: jsonb("results").notNull(),
  createdAt: createdAt(),
});
