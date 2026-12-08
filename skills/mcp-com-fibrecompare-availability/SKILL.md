# Fibre Compare

Check which fibre and broadband deals are available at a UK postcode or address (fibrecompare.com).

Hosted MCP server `https://fibrecompare.com/mcp`, listed in the official MCP registry as `com.fibrecompare/availability`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search broadband deals by postcode** (`places.availability_search.search`): Compatibility tool for clients that require search/fetch (e.g. ChatGPT deep research). Prefer check_fibre_availability. Searches fibrecompare.com for broadband deals available at a UK postcode contained in the query; returns deal ids for fetch.
