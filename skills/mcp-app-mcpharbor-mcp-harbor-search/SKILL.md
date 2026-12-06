# MCP Harbor Search

MCP Harbor directory search: search_servers, get_server, list_categories, recent_servers.

Hosted MCP server `https://mcpharbor.app/mcp`, listed in the official MCP registry as `app.mcpharbor/mcp-harbor-search`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search MCP Harbor servers** (`search.mcp_harbor_search_search_servers.search`): Search the MCP Harbor directory of MCP servers, clients and SDKs by keyword, optionally filtered by category or by listings that publish an HTTPS remote URL. Returns the best matches ranked by relevance and GitHub stars.
- **List MCP Harbor categories** (`search.mcp_harbor_search_list_categories.get`): List the category slugs used on MCP Harbor, with their display names and listing counts.
- **Recent MCP Harbor listings** (`search.mcp_harbor_search_recent_servers.get`): List recently updated MCP servers, optionally filtered by category or by listings that publish an HTTPS remote URL.
- **Search MCP Harbor** (`search.mcp_harbor_search_search_tools.search`): Search the MCP Harbor directory of MCP servers, clients and SDKs by keyword, optionally filtered by category. Returns the best matches ranked by relevance and GitHub stars. Alias of search_servers.
