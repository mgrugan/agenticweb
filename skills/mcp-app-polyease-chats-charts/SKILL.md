# PolyEase Charts

Read-only market research, 503 indicators, chart routing, asset analysis and ECB rates.

Hosted MCP server `https://chats.polyease.app/mcp`, listed in the official MCP registry as `app.polyease.chats/charts`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **product_guide** (`tools.charts_product_guide.get`): Look up published CHATS charting capabilities and limitations, not investment advice.
- **search_markets** (`tools.charts_search_markets.search`): Search website routing snapshot plus optional caller catalog, or only caller entries with catalogMode=caller_only. Caller entries are unverified by MCP.
- **list_markets** (`tools.charts_list_markets.get`): Page through website routing identities or only supplied catalog entries. Neither is a live listing verified by MCP.
- **list_market_sources** (`tools.charts_list_market_sources.get`): Describe the fixed provider discovery requests used by the website, including dynamic HIP-3 venues, and authorized shared-data boundaries.
- **list_indicators** (`tools.charts_list_indicators.get`): Discover all 503 distinct shared algorithms by category/name, paginated. MA is an alias of SMA.
- **get_reference_rates** (`tools.charts_get_reference_rates.get`): Read authorized ECB daily euro reference observations with source and full metadata; not executable prices or OHLCV.
