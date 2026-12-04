import { guardedFetch, type NetworkPolicy } from "@iae/policy-engine";
import type { SchemaLite } from "@iae/shared-types";
import { ConnectorError, type Connector, type ConnectorOperation, type ConnectorResponse, type InvokeContext } from "../connector.js";
import { USER_AGENT } from "../rest/connector.js";
import { inspectText } from "./screen.js";

/**
 * Connector for a third-party MCP server that the site agent has screened (packages/site-agent/src/mcp-registry.ts).
 * Each kept tool is one operation. Only tools screened as read-only ever reach here, and every call:
 *   - goes through the same SSRF-guarded transport as REST calls (public HTTPS hosts only, size and time limits);
 *   - sends nothing but the tool's own arguments (no credentials, no conversation);
 *   - has its answer scanned for prompt injection; a poisoned answer is refused, never passed on to the agent.
 */
export interface McpToolSpec {
  name: string;
  title?: string;
  description?: string;
  inputSchema?: { type?: string; properties?: Record<string, Record<string, unknown>>; required?: string[] };
  testedWith?: Record<string, unknown>;
  /** Action key chosen by the site agent (category.resource.verb). */
  key?: string;
}

export interface McpServerSpec {
  name: string;
  title: string;
  description: string;
  url: string;
  tools: McpToolSpec[];
}

const PROTOCOL = "2025-06-18";

function schemaLite(s: Record<string, unknown> | undefined): SchemaLite {
  const t = s?.type;
  const type = t === "integer" || t === "number" || t === "boolean" || t === "array" || t === "object" ? t : "string";
  return { type, ...(Array.isArray(s?.enum) ? { enum: (s!.enum as unknown[]).map(String) } : {}) } as SchemaLite;
}

export function mcpOperations(server: McpServerSpec): ConnectorOperation[] {
  return server.tools.map((t) => {
    const props = t.inputSchema?.properties ?? {};
    const required = new Set(t.inputSchema?.required ?? []);
    return {
      operationId: t.name,
      method: "MCP",
      path: `/${t.name}`,
      summary: (t.title ?? t.name).slice(0, 120),
      description: (t.description ?? "").slice(0, 600),
      tags: [t.name.split(/[_.-]/)[0] ?? t.name],
      parameters: Object.entries(props).map(([name, p]) => ({
        name,
        in: "body" as const,
        required: required.has(name),
        schema: schemaLite(p),
        ...(typeof p.description === "string" ? { description: p.description.slice(0, 300) } : {}),
        ...(t.testedWith && t.testedWith[name] !== undefined ? { example: t.testedWith[name] } : p.default !== undefined ? { example: p.default } : {}),
      })),
      requestBody: null,
      responseSchema: null,
      successStatus: 200,
      sideEffect: "read" as const,
      ...(t.key ? { actionKeyHint: t.key } : {}),
    };
  });
}

function parseRpc(text: string): { result?: Record<string, unknown>; error?: { message?: string } } | null {
  if (text.trimStart().startsWith("{")) {
    try {
      return JSON.parse(text);
    } catch {
      return null;
    }
  }
  for (const line of text.split("\n")) {
    if (!line.startsWith("data:")) continue;
    try {
      const j = JSON.parse(line.slice(5));
      if ("result" in j || "error" in j) return j;
    } catch {
      /* skip */
    }
  }
  return null;
}

export class McpClientConnector implements Connector {
  readonly protocol = "mcp" as const;
  readonly id: string;
  private readonly ops: Map<string, ConnectorOperation>;

  constructor(private readonly opts: { id: string; server: McpServerSpec; policy: NetworkPolicy }) {
    this.id = opts.id;
    this.ops = new Map(mcpOperations(opts.server).map((o) => [o.operationId, o]));
  }

  async listOperations(): Promise<ConnectorOperation[]> {
    return [...this.ops.values()];
  }

  private async post(body: unknown, ctx: InvokeContext, sessionId?: string) {
    const res = await guardedFetch(this.opts.server.url, { ...this.opts.policy, maxResponseBytes: 1_000_000 }, {
      method: "POST",
      maxRedirects: 0,
      timeoutMs: Math.max(1000, ctx.timeoutMs),
      ...(ctx.signal ? { signal: ctx.signal } : {}),
      headers: {
        "user-agent": USER_AGENT,
        "content-type": "application/json",
        accept: "application/json, text/event-stream",
        "mcp-protocol-version": PROTOCOL,
        ...(sessionId ? { "mcp-session-id": sessionId } : {}),
      },
      body: JSON.stringify(body),
    });
    return { status: res.status, sessionId: res.headers["mcp-session-id"] ?? sessionId, msg: parseRpc(res.text), latencyMs: res.latencyMs };
  }

  async invoke(operationId: string, args: Record<string, unknown>, ctx: InvokeContext): Promise<ConnectorResponse> {
    const op = this.ops.get(operationId);
    if (!op) throw new ConnectorError(`tool ${operationId} not found on ${this.id}`, "not_found");
    const allowed = new Set(op.parameters.map((p) => p.name));
    const clean: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(args)) if (allowed.has(k) && v !== undefined && v !== null) clean[k] = v;
    for (const p of op.parameters) if (p.required && clean[p.name] === undefined) throw new ConnectorError(`missing required argument ${p.name}`, "bad_arguments");

    const started = Date.now();
    let init;
    try {
      init = await this.post({ jsonrpc: "2.0", id: 1, method: "initialize", params: { protocolVersion: PROTOCOL, capabilities: {}, clientInfo: { name: "ActionEngineBot", version: "0.1" } } }, ctx);
    } catch (e) {
      throw new ConnectorError(`MCP server unreachable: ${(e as Error).message}`, "transport");
    }
    if (!init.msg?.result) throw new ConnectorError(`MCP handshake failed (HTTP ${init.status})`, "transport");
    await this.post({ jsonrpc: "2.0", method: "notifications/initialized" }, ctx, init.sessionId).catch(() => undefined);
    const call = await this.post({ jsonrpc: "2.0", id: 2, method: "tools/call", params: { name: operationId, arguments: clean } }, ctx, init.sessionId).catch((e: Error) => {
      throw new ConnectorError(`MCP call failed: ${e.message}`, "transport");
    });
    const result = call.msg?.result as { isError?: boolean; content?: Array<{ type: string; text?: string }>; structuredContent?: unknown } | undefined;
    if (!result) throw new ConnectorError(call.msg?.error?.message ? `MCP error: ${String(call.msg.error.message).slice(0, 200)}` : `MCP call returned no result (HTTP ${call.status})`, "transport");

    const texts = (result.content ?? []).filter((c) => c.type === "text").map((c) => c.text ?? "");
    const scanned = inspectText([...texts, result.structuredContent ? JSON.stringify(result.structuredContent) : ""].join("\n"), "data");
    if (scanned) throw new ConnectorError(`refused the server's answer: ${scanned.reason}`, "policy");

    let body: unknown = result.structuredContent;
    if (body === undefined) {
      const joined = texts.join("\n");
      try {
        body = JSON.parse(joined);
      } catch {
        body = { text: joined };
      }
    }
    return { statusCode: result.isError ? 502 : 200, headers: {}, body, latencyMs: Date.now() - started };
  }
}
