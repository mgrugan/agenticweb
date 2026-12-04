# Liliphant

Liliphant turns every meeting into connected knowledge, decisions, and actionable insights.

Hosted MCP server `https://mcp.liliphant.com/mcp`, listed in the official MCP registry as `com.liliphant.mcp/mcp`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Liliphant API docs** (`tools.mcp_search_liliphant_docs.search`): Search the Liliphant API documentation with a natural-language question. Returns the most relevant passages with their page URLs.
- **Get Liliphant API docs** (`tools.mcp_get_liliphant_api_docs.get`): Browse the Liliphant API API docs, one level at a time. Call it without arguments to get the top level: the modules and pages with a short description and the endpoints they hold. Call it with `path` set to a module's or page's link (or path) to get what is inside it; each listing links the next level. Call it with `path` set to an endpoint's link ending in ".openapi.yml" to get that endpoint as an OpenAPI file: method, url, headers, query params, path variables, a request body example and sample responses. Fetch only the level you need.
- **Quickstart Liliphant** (`tools.mcp_quickstart_liliphant.get`): Liliphant API quickstart: read the user's meetings and ask questions answered from what people actually said. Load before any Liliphant task. Call this to load the full instructions for this skill before doing the task.
