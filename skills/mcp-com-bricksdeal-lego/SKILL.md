# BricksDeal

Find exact LEGO sets by set number at European web shops, with stock and links to every shop.

Hosted MCP server `https://bricksdeal.com/mcp`, listed in the official MCP registry as `com.bricksdeal/lego`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search products** (`shopping.lego_search_products.search`): Search the BricksDeal catalogue in any of its languages (typos are corrected). Returns products, best match to the query first, with their page URL, manufacturer list price and the lowest current shop offer in the locale's market.
- **Best deals** (`shopping.lego_best_deals.get`): The largest real price drops right now in the locale's market: a shop's price against its own lowest price of the 30 days before (never a shop's own "was" price).
- **Categories** (`shopping.lego_list_categories.get`): BricksDeal's category tree with product counts and page URLs.
- **Brands** (`shopping.lego_list_brands.get`): Brands on BricksDeal (A–Z) with product counts and page URLs.
- **Shops** (`shopping.lego_list_shops.get`): Shops with current prices on BricksDeal (most products first): markets, product count, the shop's page on BricksDeal and a link to the shop.
- **Monthly price index** (`shopping.lego_price_index.get`): BricksDeal's monthly price index in the locale's market, from its own recorded shop prices: how the prices of the same products (one EAN each) at the same shops moved over a calendar month (geometric mean, median, how many got cheaper or dearer, coverage, outliers left out), the biggest fallers and risers with their page URLs, every published month and the method. `month` (YYYY-MM) picks a month; default the newest (the running month is provisional).
