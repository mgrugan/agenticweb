# Every MCP

Search the public universe of MCP servers. This data comes from the Official MCP Registry.

Hosted MCP server `https://everymcp.ai/mcp`, listed in the official MCP registry as `ai.everymcp/every-mcp`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search MCP servers** (`search.every_mcp_search_tools.search`): Search the public MCP server universe by what you want a server to do. Returns compact summaries; call get_server for a full record. Results with official_match true come first, then those with has_public_source true, then the rest, each group by relevance. Within each group, a result whose publisher owns its GitHub repository, as checked within the last 7 days, moves up a little with its stars, at most once per repository in a response, and down when the repository is archived. official_match is true when the server is published by the company the query names; how a query names a company depe
