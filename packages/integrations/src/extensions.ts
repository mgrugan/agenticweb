/**
 * Extension interfaces for protocols that are not implemented in the MVP.
 * These are contracts only — there are deliberately no fake implementations.
 * Implementations should produce `Connector` instances (see connector.ts) or plug into the
 * execution engine's strategy registry, so the discovery and execution engines stay unchanged.
 */
import type { Connector } from "./connector.js";

/** MCP client: discover tools from an external MCP server and expose them as connector operations. */
export interface McpClientConnectorFactory {
  connect(opts: { url: string; transport: "streamable_http" | "sse"; credentialRef?: string }): Promise<Connector>;
}

/** Agent-to-Agent (A2A): delegate a task to a remote agent and track it to completion. */
export interface A2ADelegate {
  fetchAgentCard(url: string): Promise<{ name: string; skills: Array<{ id: string; description: string }> }>;
  sendTask(agentUrl: string, task: { skillId: string; input: unknown; idempotencyKey: string }): Promise<{ taskId: string }>;
  getTask(agentUrl: string, taskId: string): Promise<{ state: "submitted" | "working" | "completed" | "failed" | "canceled"; output?: unknown }>;
}

/** WebMCP: tools declared by a website for in-page agents. */
export interface WebMcpInspector {
  listDeclaredTools(origin: string): Promise<Array<{ name: string; description: string; inputSchema: unknown }>>;
}

/** OAuth delegated authentication: obtain a scoped token for a user/agent without exposing it to models. */
export interface OAuthDelegation {
  authorizationUrl(opts: { serviceId: string; scopes: string[]; state: string; redirectUri: string }): Promise<string>;
  exchangeCode(opts: { serviceId: string; code: string; redirectUri: string }): Promise<{ credentialId: string; expiresAt: Date | null }>;
  refresh(credentialId: string): Promise<{ expiresAt: Date | null }>;
}

/** Authorised payments (e.g. Stripe). Always requires human approval for production charges. */
export interface PaymentProvider {
  readonly id: "stripe" | "x402" | string;
  quote(opts: { amountMinor: number; currency: string; description: string }): Promise<{ quoteId: string; expiresAt: Date }>;
  /** Must only be called with an approval id issued by the policy engine. */
  execute(opts: { quoteId: string; approvalId: string; idempotencyKey: string }): Promise<{ confirmationId: string }>;
}

/** Agent identity & reputation: verify who an agent is and look up its track record. */
export interface AgentIdentityProvider {
  verify(credential: string): Promise<{ agentId: string; issuer: string; claims: Record<string, unknown> } | null>;
  reputation(agentId: string): Promise<{ score: number; executions: number; disputes: number } | null>;
}

export const PROTOCOL_CATALOG = [
  { protocol: "openapi", name: "REST / OpenAPI", status: "implemented", description: "Functional connector: parses OpenAPI 3 specs, SSRF-guarded transport, server-side credential injection." },
  { protocol: "mcp-server", name: "MCP server", status: "implemented", description: "Exposes validated read-only/sandbox actions as MCP tools over stdio (pnpm --filter @iae/integrations mcp)." },
  { protocol: "browser", name: "Sandboxed browser", status: "implemented", description: "Playwright-based browser steps with origin-locked network, approved interactions only." },
  { protocol: "mcp-client", name: "MCP client", status: "extension_interface", description: "McpClientConnectorFactory — discover tools on external MCP servers." },
  { protocol: "a2a", name: "Agent2Agent (A2A)", status: "extension_interface", description: "A2ADelegate — delegate tasks to remote agents." },
  { protocol: "webmcp", name: "WebMCP", status: "extension_interface", description: "WebMcpInspector — read website-declared tool capabilities." },
  { protocol: "oauth", name: "OAuth delegation", status: "extension_interface", description: "OAuthDelegation — delegated, scoped credentials stored in the encrypted vault." },
  { protocol: "stripe", name: "Stripe payments", status: "extension_interface", description: "PaymentProvider — approval-gated authorised payments." },
  { protocol: "x402", name: "x402 machine payments", status: "extension_interface", description: "PaymentProvider — HTTP 402 machine-to-machine payments." },
  { protocol: "agent-identity", name: "Agent identity & reputation", status: "extension_interface", description: "AgentIdentityProvider — verify agents and look up reputation." },
] as const;
