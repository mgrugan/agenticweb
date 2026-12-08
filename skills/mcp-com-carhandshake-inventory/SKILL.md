# Car Handshake

Search and compare live vehicles from participating US and Canadian dealers outside Quebec.

Hosted MCP server `https://mcp.carhandshake.com/mcp`, listed in the official MCP registry as `com.carhandshake/inventory`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search citations** (`search.inventory_search.search`): Search participating inventory for compact citation IDs, titles and source URLs.
- **Find US/CA dealerships** (`search.inventory_find_dealerships.search`): Find participating dealerships by name or place with IDs, addresses and listing counts. Returned dealer_id values select named-dealer stock; get_dealership provides contacts and sales/service hours.
