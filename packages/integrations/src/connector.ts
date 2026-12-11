import type { ExecutionEnvironment, SchemaLite, SideEffect } from "@iae/shared-types";

/**
 * Standardised connector interface. Discovery and execution engines only talk to connectors
 * through this contract, so new protocols can be added without touching either engine.
 */

export interface ConnectorParameter {
  name: string;
  in: "path" | "query" | "header" | "body";
  required: boolean;
  schema: SchemaLite;
  description?: string;
  example?: unknown;
}

export interface ConnectorOperation {
  operationId: string;
  method: string;
  path: string;
  summary: string;
  description: string;
  tags: string[];
  parameters: ConnectorParameter[];
  requestBody: SchemaLite | null;
  requestBodyExample?: unknown;
  responseSchema: SchemaLite | null;
  /** Documented success status code (e.g. 200, 201). */
  successStatus?: number;
  sideEffect: SideEffect;
  /** Field in the response holding a provider confirmation id, if declared (x-confirmation-field). */
  confirmationField?: string;
  /** Read operation that can independently verify this one (x-verify-with). */
  verifyWith?: { operationId: string; arguments: Record<string, string>; condition?: string };
  /** Suggested semantic action key (x-action-key) — a hint, never trusted for authorisation. */
  actionKeyHint?: string;
  /** The response is a news feed (RSS or Atom) and is handed on as JSON (x-response-format: feed). */
  responseFormat?: "feed";
  deprecated?: boolean;
}

export interface InvokeContext {
  timeoutMs: number;
  signal?: AbortSignal;
  environment: ExecutionEnvironment;
  idempotencyKey?: string;
}

export interface ConnectorResponse {
  statusCode: number;
  headers: Record<string, string>;
  body: unknown;
  latencyMs: number;
}

export interface Connector {
  readonly id: string;
  readonly protocol: ConnectorProtocol;
  listOperations(): Promise<ConnectorOperation[]>;
  invoke(operationId: string, args: Record<string, unknown>, ctx: InvokeContext): Promise<ConnectorResponse>;
}

export type ConnectorProtocol = "rest" | "openapi" | "mcp" | "a2a" | "webmcp" | "browser";

export class ConnectorError extends Error {
  constructor(
    message: string,
    readonly kind: "not_found" | "bad_arguments" | "transport" | "timeout" | "policy",
  ) {
    super(message);
    this.name = "ConnectorError";
  }
}

export interface ConnectorResolver {
  get(connectorId: string): Promise<Connector>;
}

export class StaticConnectorResolver implements ConnectorResolver {
  constructor(private readonly connectors: Map<string, Connector>) {}
  async get(id: string): Promise<Connector> {
    const c = this.connectors.get(id);
    if (!c) throw new ConnectorError(`connector ${id} is not registered or not authorised`, "not_found");
    return c;
  }
}
