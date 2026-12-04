# GetMyHotels

Search hotels, get live prices, and check out in chat. Guest search needs no sign-in.

Hosted MCP server `https://mcp.getmyhotels.com`, listed in the official MCP registry as `com.getmyhotels/getmyhotels`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search** (`search.getmyhotels_search.search`): Search GetMyHotels for hotels matching a query. Returns a list of results with ids that can be passed to `fetch` for full details. Provide the destination and travel dates in the query.
