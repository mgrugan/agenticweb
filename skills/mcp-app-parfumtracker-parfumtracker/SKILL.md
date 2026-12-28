# ParfumTracker

Compare perfume and cologne prices across vetted US stores, with price history and drops.

Hosted MCP server `https://mcp.parfumtracker.app/mcp`, listed in the official MCP registry as `app.parfumtracker/parfumtracker`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search fragrance prices** (`shopping.parfumtracker_search_fragrances.search`): Search perfumes and colognes by name, brand, gender, scent notes, accords, season, concentration, size or budget. Returns each fragrance's slug, lowest current US price, price per ml, number of stores and a ParfumTracker link.
- **List current fragrance deals** (`shopping.parfumtracker_list_deals.get`): List fragrances whose current US price per ml is low compared with their own 30-day median or with other stores, and bottles (same size and packaging) at a record low price. Each item has its lowest price, store and ParfumTracker link.
- **List fragrance price drops** (`shopping.parfumtracker_list_price_drops.get`): List bottles (same size and packaging) whose current lowest US price is at least 15% and $10.00 below that bottle's usual price (its median over the last 30 days). Niche houses come first, then the largest drops. Each item has the usual and current price and a ParfumTracker link.
- **List vetted US fragrance stores** (`shopping.parfumtracker_list_stores.get`): List the US online fragrance stores ParfumTracker compares. Every store is vetted by the ParfumTracker team before it is listed. For each store: fragrances in stock, how often it has the lowest price per ml, its median price above the lowest store, and when its prices were last checked.
