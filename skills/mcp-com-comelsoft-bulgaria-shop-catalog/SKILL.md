# comelsoft.com — каталог (България)

Bulgaria: comelsoft.com online shop catalog. Search, prices, stock, delivery costs. Read-only.

Hosted MCP server `https://www.comelsoft.com/mcp`, listed in the official MCP registry as `com.comelsoft/bulgaria-shop-catalog`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search products** (`shopping.bulgaria_shop_catalo_search_products.search`): Search the catalogue by free text and/or filters. Returns up to 20 products per page with price (EUR, VAT included), stock status and the page URL. Combine `query` with category_id / brand_id / price range to narrow results; ids come from list_categories and list_brands.
- **List categories** (`shopping.bulgaria_shop_catalo_list_categories.get`): Product categories with the number of products. Without parent_id returns the top-level categories; with parent_id returns its subcategories.
- **List brands** (`shopping.bulgaria_shop_catalo_list_brands.get`): Brands that have products in the shop, with the number of products. Optional name filter.
- **Get store contact information** (`shopping.bulgaria_shop_catalo_get_store_info.get`): Company name, address, phones, e-mail, website and opening hours.
