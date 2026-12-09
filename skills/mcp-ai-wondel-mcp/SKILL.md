# Wondel.ai MCP servers

26 authless MCP servers: flights, stays, maps, shopping, web search, Polish web (Allegro, OLX, NBP).

Hosted MCP server `https://mcp.wondel.ai/mcp`, listed in the official MCP registry as `ai.wondel/mcp`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List MCP servers** (`search.mcp_list_servers.get`): Lists the remote MCP servers hosted on mcp.wondel.ai: what each is for, its category, latency, status and tool names. Use it to pick the right server for a task, then connect to `endpoint` with any MCP client (Streamable HTTP, no auth). Filter by `category`, or by `query`, a case-insensitive text match over server title, summary and tool names.
