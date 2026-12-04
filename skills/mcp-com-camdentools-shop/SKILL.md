# Camden Tools

UK tool shop: search, prices ex/inc VAT, stock, delivery, order tracking and basket links.

Hosted MCP server `https://camdentools.com/mcp`, listed in the official MCP registry as `com.camdentools/shop`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search products** (`shopping.shop_search_products.search`): Full-text search of the Camden Tools catalogue (tools and hardware, electrical, cleaning, household, garden, safety and more). Returns compact products with prices ex/inc VAT, stock and a link. Out-of-stock products are left out unless include_out_of_stock is true. Use page/per_page to paginate and brand/min_price/max_price to narrow down.
- **List products** (`shopping.shop_list_products.get`): Browse a product collection: most popular, newest, on sale, Website Express eligible, or a category by slug (see list_categories). Supports paging, sorting and brand/price filters.
