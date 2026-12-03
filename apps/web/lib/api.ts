import type {
  ActionDetailDTO,
  ActionDTO,
  ActionSearchRequest,
  AgentDTO,
  AnalyticsDTO,
  ApiErrorBody,
  ApprovalDTO,
  AuditLogDTO,
  BenchmarkRunDTO,
  ComputeStatusDTO,
  DiscoveryJobDTO,
  DiscoveryJobRequestInput,
  ExecutionDTO,
  ExecutionReceipt,
  ExecutionRequestInput,
  ExecutionResultDTO,
  IntegrationDTO,
  ModelProviderId,
  Paginated,
  PermissionGrantDTO,
  ServiceDTO,
  WorkflowVersionDTO,
} from "@iae/shared-types";
import { isRecord, toQueryString } from "./utils";

/** All browser requests go through the Next.js proxy, which attaches the API key server-side. */
export const API_PROXY_PREFIX = "/api/iae";

export class ApiError extends Error {
  constructor(
    readonly status: number,
    readonly code: string,
    message: string,
    readonly details?: unknown,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

export function isApiError(e: unknown): e is ApiError {
  return e instanceof ApiError;
}

function isApiErrorBody(v: unknown): v is ApiErrorBody {
  return isRecord(v) && isRecord(v.error) && typeof v.error.message === "string";
}

export interface RawResponse {
  status: number;
  ok: boolean;
  durationMs: number;
  headers: Record<string, string>;
  body: unknown;
}

/** Low level request returning the raw response (used by the API playground). */
export async function rawRequest(method: string, path: string, body?: unknown): Promise<RawResponse> {
  const started = performance.now();
  const res = await fetch(`${API_PROXY_PREFIX}${path}`, {
    method,
    headers: {
      accept: "application/json",
      ...(body !== undefined ? { "content-type": "application/json" } : {}),
    },
    ...(body !== undefined ? { body: JSON.stringify(body) } : {}),
    cache: "no-store",
  });
  const text = await res.text();
  let parsed: unknown = text;
  try {
    parsed = text ? (JSON.parse(text) as unknown) : null;
  } catch {
    /* keep text */
  }
  const headers: Record<string, string> = {};
  res.headers.forEach((v, k) => {
    headers[k] = v;
  });
  return { status: res.status, ok: res.ok, durationMs: performance.now() - started, headers, body: parsed };
}

async function request<T>(method: string, path: string, body?: unknown): Promise<T> {
  let res: RawResponse;
  try {
    res = await rawRequest(method, path, body);
  } catch (e) {
    throw new ApiError(0, "NETWORK_ERROR", e instanceof Error ? e.message : "Network request failed");
  }
  if (!res.ok) {
    if (isApiErrorBody(res.body)) {
      throw new ApiError(res.status, res.body.error.code, res.body.error.message, res.body.error.details);
    }
    throw new ApiError(res.status, "HTTP_ERROR", `Request failed with HTTP ${res.status}`);
  }
  return res.body as T;
}

const get = <T>(path: string) => request<T>("GET", path);
const post = <T>(path: string, body: unknown = {}) => request<T>("POST", path, body);
const del = <T>(path: string) => request<T>("DELETE", path);
const enc = encodeURIComponent;

/* ---------------------------------------------------------------------------
 * Endpoint-specific types not exported by @iae/shared-types
 * ------------------------------------------------------------------------- */

export interface HealthDTO {
  ok: boolean;
  db: boolean | string;
  redis: boolean | string;
}

export interface ActionFacetsDTO {
  categories: string[];
  services: Array<{ slug: string; name: string }>;
}

export interface ListActionsParams {
  service?: string;
  status?: string;
  category?: string;
  limit?: number;
  offset?: number;
}

export type ExecutionSource = "api" | "discovery" | "benchmark" | "worker";

export interface ListExecutionsParams {
  status?: string;
  source?: ExecutionSource | "";
  actionId?: string;
  limit?: number;
  offset?: number;
}

export interface WorkflowValidationIssue {
  severity: "error" | "warning";
  path: string;
  message: string;
}

export interface WorkflowValidationResult {
  ok: boolean;
  issues: WorkflowValidationIssue[];
  effectiveSideEffect: string | null;
  hash: string | null;
}

export type ApprovalSubject = "execution" | "workflow_publish";
export type ApprovalWithSubject = ApprovalDTO & { subject: ApprovalSubject; subjectId: string | null };

export interface CreateServiceInput {
  slug: string;
  name: string;
  category: string;
  baseUrl: string;
  specUrl: string | null;
  targetType: string;
  allowedDomains: string[];
  sandbox: boolean;
  authorized: boolean;
  authorizationNote: string | null;
}

export interface CreateGrantInput {
  agentId: string | null;
  actionPattern: string;
  effect: PermissionGrantDTO["effect"];
  environment: PermissionGrantDTO["environment"];
}

export interface IssuedKeyDTO {
  id: string;
  key: string;
  prefix: string;
}

export interface RunBenchmarkInput {
  tasks?: number;
  provider?: ModelProviderId;
}

export type Items<T> = { items: T[] };

export interface PublishCandidateResult {
  actionId: string;
  workflowId: string;
  version: number;
  status: string;
  approvalId: string | null;
}

/** GET /v1/executions/:id/receipt also reports whether the stored receipt hash re-verifies. */
export type ReceiptWithValidity = ExecutionReceipt & { hashValid?: boolean };

/* ---------------------------------------------------------------------------
 * Typed client
 * ------------------------------------------------------------------------- */

export const api = {
  health: () => get<HealthDTO>("/health"),

  services: {
    list: () => get<Items<ServiceDTO>>("/v1/services"),
    create: (input: CreateServiceInput) => post<ServiceDTO>("/v1/services", input),
    setAuthorization: (id: string, authorized: boolean, note: string | null) =>
      post<ServiceDTO>(`/v1/services/${enc(id)}/authorization`, { authorized, note }),
  },

  actions: {
    list: (params: ListActionsParams = {}) => get<Paginated<ActionDTO>>(`/v1/actions${toQueryString({ ...params })}`),
    search: (req: Partial<ActionSearchRequest>) => post<Paginated<ActionDTO>>("/v1/actions/search", req),
    facets: () => get<ActionFacetsDTO>("/v1/actions/facets"),
    get: (idOrKey: string) => get<ActionDetailDTO>(`/v1/actions/${enc(idOrKey)}`),
  },

  discovery: {
    list: () => get<Items<DiscoveryJobDTO>>("/v1/discovery/jobs"),
    get: (id: string) => get<DiscoveryJobDTO>(`/v1/discovery/jobs/${enc(id)}`),
    create: (req: DiscoveryJobRequestInput) => post<DiscoveryJobDTO>("/v1/discovery/jobs", req),
    cancel: (id: string) => post<DiscoveryJobDTO>(`/v1/discovery/jobs/${enc(id)}/cancel`),
    /** Publish a candidate that was held for review (irreversible ops are never executed by discovery). */
    publishCandidate: (candidateId: string) =>
      request<PublishCandidateResult>("POST", `/v1/discovery/candidates/${enc(candidateId)}/publish`),
  },

  executions: {
    create: (req: ExecutionRequestInput) => post<ExecutionResultDTO>("/v1/executions", req),
    list: (params: ListExecutionsParams = {}) =>
      get<Paginated<ExecutionDTO>>(`/v1/executions${toQueryString({ ...params })}`),
    get: (id: string) => get<ExecutionResultDTO>(`/v1/executions/${enc(id)}`),
    receipt: (id: string) => get<ReceiptWithValidity>(`/v1/executions/${enc(id)}/receipt`),
  },

  workflows: {
    get: (id: string) => get<WorkflowVersionDTO>(`/v1/workflows/${enc(id)}`),
    validate: (id: string, definition?: unknown) =>
      post<WorkflowValidationResult>(`/v1/workflows/${enc(id)}/validate`, definition === undefined ? {} : { definition }),
    activate: (id: string) => post<WorkflowVersionDTO>(`/v1/workflows/${enc(id)}/activate`),
  },

  analytics: () => get<AnalyticsDTO>("/v1/analytics"),
  compute: () => get<ComputeStatusDTO>("/v1/compute/status"),

  approvals: {
    list: (status: "pending" | "approved" | "rejected" | "" = "pending") =>
      get<Items<ApprovalWithSubject>>(`/v1/approvals${toQueryString({ status })}`),
    approve: (id: string) => post<ApprovalDTO>(`/v1/approvals/${enc(id)}/approve`),
    reject: (id: string) => post<ApprovalDTO>(`/v1/approvals/${enc(id)}/reject`),
  },

  permissions: {
    list: () => get<Items<PermissionGrantDTO>>("/v1/permissions"),
    create: (input: CreateGrantInput) => post<PermissionGrantDTO>("/v1/permissions", input),
    remove: (id: string) => del<unknown>(`/v1/permissions/${enc(id)}`),
  },

  agents: {
    list: () => get<Items<AgentDTO>>("/v1/agents"),
    create: (input: { name: string; description: string }) => post<AgentDTO>("/v1/agents", input),
    issueKey: (agentId: string, scopes: string[]) => post<IssuedKeyDTO>(`/v1/agents/${enc(agentId)}/keys`, { scopes }),
    revokeKey: (keyId: string) => del<unknown>(`/v1/api-keys/${enc(keyId)}`),
  },

  auditLogs: () => get<Items<AuditLogDTO>>("/v1/audit-logs"),
  integrations: () => get<Items<IntegrationDTO>>("/v1/integrations"),

  benchmarks: {
    list: () => get<Items<BenchmarkRunDTO>>("/v1/benchmarks"),
    run: (input: RunBenchmarkInput = {}) => post<{ jobId: string }>("/v1/benchmarks/run", input),
  },

  demo: {
    serviceChange: (version: 1 | 2) => post<unknown>("/v1/demo/service-change", { version }),
  },
};

export function errorMessage(e: unknown): string {
  if (isApiError(e)) return e.message;
  if (e instanceof Error) return e.message;
  return "Unknown error";
}
