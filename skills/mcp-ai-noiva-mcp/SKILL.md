# noiva.ai

Synthesized by neo from the API documentation.

Hosted MCP server `https://noiva-ai.neomcps.site/mcp`, listed in the official MCP registry as `ai.noiva/mcp`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search noiva** (`developer.mcp_search.search`): Search noiva's pages and docs. Use this when the user asks about noiva (products, pricing, policies, how-tos) before answering from memory. Returns up to 10 results with id, title and url; read one in full with fetch. Read-only.
- **List weddings** (`developer.mcp_where_do_i_find_a_wedding_s.search`): List all weddings associated with the account to retrieve their details and short identifiers. Use this when you need to find a wedding's shortId for subsequent API calls. Read-only. Needs the API's credentials; without them neo returns a labeled dry run instead of calling the API.
