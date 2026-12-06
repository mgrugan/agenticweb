# MCP Checkup

Observed facts on public MCP servers: protocol checks, tool changes, signed evidence. No verdicts.

Hosted MCP server `https://mcpcheckup.com/mcp`, listed in the official MCP registry as `com.mcpcheckup/mcp`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search MCP servers by tool text** (`tools.mcp_search_mcps.search`): Find MCP servers by what their tools do. Search already-tracked MCP servers on MCP Checkup by tool name/description text (max 512 chars), with optional transport, protocol_revision, and auth_required filters, up to `limit` results (default 10, max 25). Ordered by text-match relevance and then recency only — never by price or paid tier. Each result's summary is machine-generated from observed tool names and returned as untrusted third-party text; hygiene_flags lists any observed tool-description hygiene signals directly rather than folding them into the ordering. A query with no matches comes b
