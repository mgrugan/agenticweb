import type { FastifyInstance } from "fastify";
import { StreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/streamableHttp.js";
import { searchActions } from "@iae/database";
import { findActions } from "../search-index.js";
import { createActionMcpServer } from "@iae/integrations";
import { ExecutionRequestZ } from "@iae/shared-types";
import type { AppContext } from "../context.js";
import { requireScope } from "../context.js";

/**
 * Hosted MCP endpoint (Streamable HTTP, stateless). Companies connect an MCP client to
 * POST /mcp with `Authorization: Bearer <their API key>`. Every verified action becomes a tool.
 * Tool calls go through the normal execution service: the key's scopes, permission grants,
 * verification and receipts all apply. The MCP layer adds no privileged path.
 */
export async function mcpRoutes(app: FastifyInstance, ctx: AppContext) {
  const { db, runtime } = ctx;

  app.post("/mcp", async (req, reply) => {
    const auth = requireScope(req, "actions:read");
    const caller = { orgId: auth.orgId, agentId: auth.agentId, actor: auth.actor, scopes: auth.scopes };
    const server = await createActionMcpServer(
      {
        // One page of active actions: the first ones become direct tools, everything else is reached through
        // find_actions / run_action (database search), so a request stays fast however large the library grows.
        listActions: async () => (await searchActions(db, auth.orgId, { query: "", status: "active", limit: 200, offset: 0 })).items,
        searchActions: async (query, limit) => (await findActions(db, auth.orgId, { query, status: "active", limit, offset: 0 })).items,
        execute: async (action, inputs, environment) => {
          requireScope(req, "actions:execute");
          return runtime.executionService.execute(caller, ExecutionRequestZ.parse({ action, inputs, constraints: { environment } }));
        },
      },
      // Self-serve keys are sandbox-only in this MVP.
      { environmentFor: () => "sandbox" },
    );
    const transport = new StreamableHTTPServerTransport({ sessionIdGenerator: undefined, enableJsonResponse: true });
    reply.hijack();
    reply.raw.on("close", () => {
      void transport.close();
      void server.close();
    });
    await server.connect(transport);
    await transport.handleRequest(req.raw, reply.raw, req.body);
  });

  // Stateless server: no server-initiated streams or sessions.
  const notAllowed = async (_req: unknown, reply: { status: (n: number) => { send: (b: unknown) => unknown } }) =>
    reply.status(405).send({ jsonrpc: "2.0", error: { code: -32000, message: "Method not allowed" }, id: null });
  app.get("/mcp", notAllowed);
  app.delete("/mcp", notAllowed);
}
