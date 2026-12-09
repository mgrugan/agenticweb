# StoragePrices: Australian Self-Storage Prices

Australian self-storage prices: cheapest and best-value units near any suburb, promos and trends.

Hosted MCP server `https://storageprices.au/mcp`, listed in the official MCP registry as `au.storageprices/storage-prices`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **search** (`tools.storage_prices_search.search`): Search StoragePrices for Australian suburbs that have self-storage pricing data. Returns a list of matching suburb documents (id, title, url). Use the returned id with the 'fetch' tool to get a full pricing snapshot. When no published suburb page matches, it falls back to facility suburbs that have current prices and returns those as 'place:<state>:<slug>' ids with result_scope='facilities_only' (e.g. 'place:nsw:bondi-junction') — still fetchable, just without a suburb page behind them. Generic words (storage, prices, cheapest, ...) and state names are stripped first, so 'storage prices sydney
