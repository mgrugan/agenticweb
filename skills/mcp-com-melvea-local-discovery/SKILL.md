# Melvea Local Honey Discovery

Citation-backed honey producer discovery by place or varietal. Free, no auth.

Hosted MCP server `https://mcp.melvea.com`, listed in the official MCP registry as `com.melvea/local-discovery`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **search** (`places.local_discovery_search.search`): Search the Melvea local honey directory by free-text query and return matching producers as a list of results (id, title, url). Designed for ChatGPT Deep Research and Company Knowledge. Use for any local-honey discovery query that names or implies a place; the tool parses place and varietal from the query. Returns an honest empty list when nothing matches — never fabricate. Pair with fetch to retrieve full producer detail.
