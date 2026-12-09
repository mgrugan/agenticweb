# Boostermage MTG Prices

Live MTG sealed product prices across UK retailers. Search, compare, track deals and price drops.

Hosted MCP server `https://mcp.boostermage.com/mcp`, listed in the official MCP registry as `com.boostermage/mtg-prices`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **search_products** (`shopping.mtg_prices_search_products.search`): Search the sealed MTG catalogue by product name, set name, ID, or category. Descriptive words such as 'sealed products' are accepted.
- **get_retailer_list** (`shopping.mtg_prices_get_retailer_list.get`): List all tracked MTG retailers.
- **get_upcoming_releases** (`shopping.mtg_prices_get_upcoming_releases.get`): Get upcoming MTG release schedule with confirmed dates.
- **find_deals** (`shopping.mtg_prices_find_deals.search`): Find MTG products currently priced below average market price.
- **find_in_stock** (`shopping.mtg_prices_find_in_stock.search`): Find MTG products currently in stock or pre-order.
- **get_price_drops** (`shopping.mtg_prices_get_price_drops.get`): Find MTG products that dropped in price recently. Useful for answering 'what dropped in price' or 'price drops in last N hours'.
