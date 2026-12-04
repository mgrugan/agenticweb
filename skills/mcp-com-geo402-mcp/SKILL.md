# Geo402 Geo Search and Web Fetch

Google search and public web pages as seen from another country. Pay per call.

Hosted MCP server `https://geo402.com/mcp`, listed in the official MCP registry as `com.geo402/mcp`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Available countries (free)** (`search.mcp_list_countries.get`): Free. All 2-letter country codes available for the exit IP.
- **Free sample result (no payment)** (`search.mcp_free_sample.get`): Free. A real, recent result from a paid tool: fetch (a product page from Germany), compare (one product's price in several countries) or search (a Google search from Canada in French).
- **Pricing and how payment works (free)** (`search.mcp_how_to_pay.get`): Free. Prices, network and how paid tools are paid on this hosted MCP server.
