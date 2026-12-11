import { guardedFetch, PolicyViolationError, type NetworkPolicy } from "@iae/policy-engine";
import { validateSchemaLite } from "@iae/shared-types";
import { ConnectorError, type Connector, type ConnectorOperation, type ConnectorResponse, type InvokeContext } from "../connector.js";
import { parseOpenApi } from "./openapi.js";
import { FEED_ACCEPT, parseFeed } from "./feed.js";
import { isSkillSpec, loadSkillMcp, loadSkillSpec } from "./spec-source.js";
import { McpClientConnector, type McpServerSpec } from "../mcp/client-connector.js";

export interface RestConnectorOptions {
  id: string;
  baseUrl: string;
  policy: NetworkPolicy;
  /** Either a pre-parsed operation list or an OpenAPI document. */
  operations?: ConnectorOperation[];
  spec?: unknown;
  /** Returns headers carrying credentials. Resolved server-side from the encrypted vault. */
  credentialHeaders?: () => Promise<Record<string, string>>;
}

/** Sent to every site we call, so operators can identify (and block) us. */
export const USER_AGENT = "ActionEngineBot/0.1 (automated agent; respects robots.txt)";

/** Functional REST/OpenAPI connector with SSRF-guarded transport. */
export class RestConnector implements Connector {
  readonly protocol = "openapi" as const;
  readonly id: string;
  private readonly ops: Map<string, ConnectorOperation>;
  constructor(private readonly opts: RestConnectorOptions) {
    this.id = opts.id;
    const operations = opts.operations ?? (opts.spec ? parseOpenApi(opts.spec).operations : []);
    this.ops = new Map(operations.map((o) => [o.operationId, o]));
  }

  /** Builds the connector for a service's description. A skill may be a screened MCP server instead of a REST API. */
  static async fromSpecUrl(opts: Omit<RestConnectorOptions, "operations" | "spec"> & { specUrl: string; timeoutMs?: number }): Promise<Connector> {
    if (isSkillSpec(opts.specUrl)) {
      const mcp = loadSkillMcp(opts.specUrl);
      if (mcp) return new McpClientConnector({ id: opts.id, server: mcp as McpServerSpec, policy: opts.policy });
      return new RestConnector({ ...opts, spec: loadSkillSpec(opts.specUrl) });
    }
    const res = await guardedFetch(opts.specUrl, opts.policy, { timeoutMs: opts.timeoutMs ?? 10_000, headers: await (opts.credentialHeaders?.() ?? Promise.resolve({})) });
    if (res.status !== 200) throw new ConnectorError(`spec fetch failed with status ${res.status}`, "transport");
    return new RestConnector({ ...opts, spec: res.body });
  }

  async listOperations(): Promise<ConnectorOperation[]> {
    return [...this.ops.values()];
  }

  async invoke(operationId: string, args: Record<string, unknown>, ctx: InvokeContext): Promise<ConnectorResponse> {
    const op = this.ops.get(operationId);
    if (!op) throw new ConnectorError(`operation ${operationId} not found on ${this.id}`, "not_found");
    let path = op.path;
    const query = new URLSearchParams();
    const headers: Record<string, string> = { accept: op.responseFormat === "feed" ? FEED_ACCEPT : "application/json", "user-agent": USER_AGENT };
    let body: unknown;
    for (const p of op.parameters) {
      const v = args[p.name];
      if (v === undefined || v === null) {
        if (p.required) throw new ConnectorError(`missing required argument ${p.name}`, "bad_arguments");
        continue;
      }
      const issues = validateSchemaLite(p.schema, v);
      if (issues.length) throw new ConnectorError(`argument ${p.name} invalid: ${issues[0]!.message}`, "bad_arguments");
      if (p.in === "path") path = path.replace(`{${p.name}}`, encodeURIComponent(String(v)));
      else if (p.in === "query") query.set(p.name, typeof v === "object" ? JSON.stringify(v) : String(v));
      else if (p.in === "header") headers[p.name.toLowerCase()] = String(v);
      else body = v;
    }
    if (/\{[^}]+\}/.test(path)) throw new ConnectorError("unresolved path parameters", "bad_arguments");
    if (body !== undefined) headers["content-type"] = "application/json";
    if (ctx.idempotencyKey && op.sideEffect !== "read") headers["idempotency-key"] = ctx.idempotencyKey;
    headers["x-iae-environment"] = ctx.environment;
    Object.assign(headers, await (this.opts.credentialHeaders?.() ?? Promise.resolve({})));
    const qs = query.toString();
    const url = `${this.opts.baseUrl.replace(/\/$/, "")}${path}${qs ? `?${qs}` : ""}`;
    try {
      const res = await guardedFetch(url, this.opts.policy, {
        method: op.method,
        headers,
        ...(body !== undefined ? { body: JSON.stringify(body) } : {}),
        timeoutMs: ctx.timeoutMs,
        ...(ctx.signal ? { signal: ctx.signal } : {}),
      });
      if (op.responseFormat === "feed" && res.status >= 200 && res.status < 300) {
        // A news feed is XML; hand on the same small JSON shape whichever feed format the site uses.
        const feed = typeof res.body === "string" ? parseFeed(res.body) : null;
        if (!feed) throw new ConnectorError("the site did not return a readable news feed", "transport");
        return { statusCode: res.status, headers: { ...res.headers, "content-type": "application/json" }, body: feed, latencyMs: res.latencyMs };
      }
      return { statusCode: res.status, headers: res.headers, body: res.body, latencyMs: res.latencyMs };
    } catch (err) {
      if (err instanceof ConnectorError) throw err;
      if (err instanceof PolicyViolationError) throw new ConnectorError(err.message, "policy");
      const e = err as Error & { cause?: unknown };
      if (e.name === "AbortError" || e.name === "TimeoutError" || /timeout|aborted/i.test(e.message)) throw new ConnectorError(`request timed out after ${ctx.timeoutMs}ms`, "timeout");
      throw new ConnectorError(`transport error: ${e.message}`, "transport");
    }
  }
}
