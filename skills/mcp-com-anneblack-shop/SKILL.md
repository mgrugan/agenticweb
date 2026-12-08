# anne black — handmade porcelain

Danish handmade porcelain: search products, prices, stock, shipping, retailers; create basket links.

Hosted MCP server `https://www.anneblack.com/mcp/`, listed in the official MCP registry as `com.anneblack/shop`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **search products** (`finance.shop_search_products.search`): search the anne black catalogue by words (name, sku, colour, description), colour, category or max price. returns products with price, stock status, url and image. for products with variants, call get_product to see colours/sizes.
- **list categories** (`finance.shop_list_categories.get`): the shop categories (interior, tableware, jewellery, collections and their sub-categories) with ids for search_products.
- **find retailers** (`finance.shop_find_retailers.search`): physical shops that sell anne black, optionally filtered by country (english name, e.g. "Germany") or city. also returns the own shop in copenhagen.
- **about anne black** (`finance.shop_about_anne_black.get`): facts about the studio: what it makes, sizes and mounting of knobs and hooks, sites and currencies, shop address and opening hours, contact and wholesale.
