# NodeKya: MCP server safety grades

Safety grades (A-F) for MCP servers: what each can access, risk signals, install scripts, CVEs.

Hosted MCP server `https://nodekya.com/api/mcp`, listed in the official MCP registry as `com.nodekya/grades`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search MCP server safety grades** (`tools.grades_search_mcp_servers.search`): Find MCP servers in the official MCP registry by name or purpose and get their NodeKya safety grade (A-F). Use before recommending or installing an MCP server.
