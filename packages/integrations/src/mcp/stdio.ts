import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { IAEClient } from "@iae/sdk";
import { createActionMcpServer } from "./server.js";

/**
 * stdio entry point:  IAE_API_URL=http://localhost:4000 IAE_API_KEY=iae_... pnpm --filter @iae/integrations mcp
 * The API key is that of an agent; its scopes and permission grants apply to every tool call.
 */
async function main() {
  const apiKey = process.env.IAE_API_KEY;
  if (!apiKey) throw new Error("IAE_API_KEY is required");
  const client = new IAEClient({ baseUrl: process.env.IAE_API_URL ?? "http://localhost:4000", apiKey });
  const server = await createActionMcpServer({
    listActions: async () => (await client.listActions({ status: "active", limit: 200 })).items,
    execute: (action, inputs, environment) => client.execute({ action, inputs, constraints: { environment } }),
  });
  await server.connect(new StdioServerTransport());
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
