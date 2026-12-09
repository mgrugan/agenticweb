# CommodityScope

Physical commodity prices, seaborne freight and delivered costs, with date and basis.

Hosted MCP server `https://commodityscope.com/mcp`, listed in the official MCP registry as `com.commodityscope/market-data`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List catalog sectors and families** (`tools.market_data_list_sectors.get`): List the catalog structure with counts and no prices: commodity sectors (energy, freight, steel, fertilizers, grains_feed, …), publication families (crude-gas, refined-products, freight, china, …), the total number of published series, and the counts of rows without a sector (unassigned) or without a family (unassigned_family). Use it to choose a sector or family filter for search_markets. Takes no arguments.
