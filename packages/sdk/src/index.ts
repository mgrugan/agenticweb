import type {
  ActionDetailDTO,
  ActionDTO,
  ActionSearchRequest,
  AnalyticsDTO,
  ApiErrorBody,
  ComputeStatusDTO,
  DiscoveryJobDTO,
  DiscoveryJobRequestInput,
  ExecutionDTO,
  ExecutionReceipt,
  ExecutionRequestInput,
  ExecutionResultDTO,
  Paginated,
  ServiceDTO,
  WorkflowVersionDTO,
} from "@iae/shared-types";

export * from "@iae/shared-types";

export class IAEApiError extends Error {
  constructor(
    readonly status: number,
    readonly code: string,
    message: string,
    readonly details?: unknown,
  ) {
    super(message);
    this.name = "IAEApiError";
  }
}

export interface IAEClientOptions {
  baseUrl: string;
  apiKey: string;
  fetch?: typeof fetch;
  timeoutMs?: number;
}

export interface WorkflowValidationResponse {
  ok: boolean;
  issues: Array<{ severity: "error" | "warning"; path: string; message: string }>;
  effectiveSideEffect: string | null;
  hash: string | null;
}

/** Typed TypeScript client for the Internet Action Engine developer API (v1). */
export class IAEClient {
  private readonly baseUrl: string;
  private readonly fetchImpl: typeof fetch;
  constructor(private readonly opts: IAEClientOptions) {
    this.baseUrl = opts.baseUrl.replace(/\/$/, "");
    this.fetchImpl = opts.fetch ?? fetch;
  }

  private async request<T>(method: string, path: string, body?: unknown, headers: Record<string, string> = {}): Promise<T> {
    const res = await this.fetchImpl(`${this.baseUrl}${path}`, {
      method,
      headers: {
        authorization: `Bearer ${this.opts.apiKey}`,
        accept: "application/json",
        ...(body !== undefined ? { "content-type": "application/json" } : {}),
        ...headers,
      },
      ...(body !== undefined ? { body: JSON.stringify(body) } : {}),
      signal: AbortSignal.timeout(this.opts.timeoutMs ?? 60_000),
    });
    const text = await res.text();
    const json = text ? (JSON.parse(text) as unknown) : undefined;
    if (!res.ok) {
      const err = (json as ApiErrorBody | undefined)?.error;
      throw new IAEApiError(res.status, err?.code ?? "HTTP_ERROR", err?.message ?? `HTTP ${res.status}`, err?.details);
    }
    return json as T;
  }

  listServices(): Promise<{ items: ServiceDTO[] }> {
    return this.request("GET", "/v1/services");
  }
  listActions(params: { service?: string; status?: string; limit?: number; offset?: number } = {}): Promise<Paginated<ActionDTO>> {
    const qs = new URLSearchParams(Object.entries(params).filter(([, v]) => v !== undefined).map(([k, v]) => [k, String(v)] as [string, string]));
    return this.request("GET", `/v1/actions${qs.size ? `?${qs}` : ""}`);
  }
  getAction(idOrKey: string): Promise<ActionDetailDTO> {
    return this.request("GET", `/v1/actions/${encodeURIComponent(idOrKey)}`);
  }
  searchActions(req: Partial<ActionSearchRequest>): Promise<Paginated<ActionDTO>> {
    return this.request("POST", "/v1/actions/search", req);
  }
  createDiscoveryJob(req: DiscoveryJobRequestInput): Promise<DiscoveryJobDTO> {
    return this.request("POST", "/v1/discovery/jobs", req);
  }
  getDiscoveryJob(id: string): Promise<DiscoveryJobDTO> {
    return this.request("GET", `/v1/discovery/jobs/${id}`);
  }
  cancelDiscoveryJob(id: string): Promise<DiscoveryJobDTO> {
    return this.request("POST", `/v1/discovery/jobs/${id}/cancel`, {});
  }
  execute(req: ExecutionRequestInput): Promise<ExecutionResultDTO> {
    return this.request("POST", "/v1/executions", req, req.idempotencyKey ? { "idempotency-key": req.idempotencyKey } : {});
  }
  getExecution(id: string): Promise<ExecutionDTO> {
    return this.request("GET", `/v1/executions/${id}`);
  }
  getReceipt(id: string): Promise<ExecutionReceipt> {
    return this.request("GET", `/v1/executions/${id}/receipt`);
  }
  getWorkflow(id: string): Promise<WorkflowVersionDTO> {
    return this.request("GET", `/v1/workflows/${id}`);
  }
  validateWorkflow(id: string, definition?: unknown): Promise<WorkflowValidationResponse> {
    return this.request("POST", `/v1/workflows/${id}/validate`, definition === undefined ? {} : { definition });
  }
  analytics(): Promise<AnalyticsDTO> {
    return this.request("GET", "/v1/analytics");
  }
  computeStatus(): Promise<ComputeStatusDTO> {
    return this.request("GET", "/v1/compute/status");
  }

  /** Poll a discovery job until it reaches a terminal state. */
  async waitForDiscoveryJob(id: string, opts: { intervalMs?: number; timeoutMs?: number } = {}): Promise<DiscoveryJobDTO> {
    const deadline = Date.now() + (opts.timeoutMs ?? 120_000);
    for (;;) {
      const job = await this.getDiscoveryJob(id);
      if (["completed", "failed", "cancelled", "budget_exceeded"].includes(job.status)) return job;
      if (Date.now() > deadline) throw new Error(`discovery job ${id} did not finish in time`);
      await new Promise((r) => setTimeout(r, opts.intervalMs ?? 500));
    }
  }
}
