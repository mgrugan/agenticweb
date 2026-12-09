# com.htagai/htag-docs

Public HTAG discovery for MCP tools, API endpoints, OpenAPI ops, and agents.

Hosted MCP server `https://api.htagai.com/mcp/v1/servers/htag-docs/mcp`, listed in the official MCP registry as `com.htagai/htag-docs`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **list_guides** (`developer.htag_docs_list_guides.get`): List the HtAG agent guides: name, uri, title, summary, updated date and source URL. Read 'calling-htag' with `get_guide` before planning HtAG data calls.
- **get_pricing** (`developer.htag_docs_get_pricing.get`): The HtAG data API rate card: list AUD per unit for each tier (Reference, Standard, Enhanced, Premium, Restricted) and each monthly volume band, linked-plan multipliers, the free allowance and an as-of date, plus how to read the `billing` receipt on htag tool results. Use it to estimate a call before making it: units x rate x plan multiplier. Also served as pricing://rate-card.
- **list_mcp_servers** (`developer.htag_docs_list_mcp_servers.get`): List every MCP server HTAG currently exposes. Each entry includes the server name, a short description, its mount path, and whether it is public (no auth required).
- **list_api_endpoints** (`developer.htag_docs_list_api_endpoints.get`): List HTAG public REST endpoints. Optional `tag` (e.g. 'Markets', 'Property', 'Spatial') and `query` (substring against path / summary) filters. Returns path, method, operationId, tags, and summary for each match.
- **list_micro_agents** (`developer.htag_docs_list_micro_agents.get`): List every callable HTAG micro-agent — turnkey agents that compose endpoint chains and apply HTAG methodology. Examples: 'suburb-analysis', 'suburb-comparison', 'comprehensive-dd'. Useful when a use case is best served by an existing agent rather than raw endpoint composition.
