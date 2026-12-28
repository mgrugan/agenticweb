# Alshhbaa Brassware Store — نحاسيات الشهباء

Chandeliers and lighting from Saudi Arabia: search, live prices and stock, size advice, cart check.

Hosted MCP server `https://shop.alshhbaa.com/.well-known/mcp`, listed in the official MCP registry as `com.alshhbaa.shop/server`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Alshhbaa Brassware Products** (`shopping.server_search_products.search`): Use when a shopper wants to discover classic and luxury chandeliers (crystal, Maria Theresa, Murano, brass), table lamps, wall sconces, or glass cups. Give at least one of query, category, or maxPrice. Returns matching product IDs, SKUs, VAT-inclusive SAR prices, and canonical storefront URLs.
- **Get Product Details** (`shopping.server_get_product_details.get`): Use after searching or when you already know a product slug, numeric ID, or name and need full details. Returns the live VAT-inclusive SAR price, stock quantity, SKU, Arabic description, image URLs, and canonical product URL.
- **List Lighting Categories** (`shopping.server_list_categories.get`): Use when a shopper wants to browse store departments before searching specific items. Returns published lighting categories (chandeliers, lamps, sconces, chandelier accessories) with numeric IDs, slugs, and canonical URLs.
