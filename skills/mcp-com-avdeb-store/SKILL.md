# AVDEB Store

Search AVDEB stickers, decals, name badges and gifts, and get exact quotes with shipping.

Hosted MCP server `https://avdeb.com/mcp`, listed in the official MCP registry as `com.avdeb/store`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search products** (`shopping.store_search_products.search`): Search the AVDEB catalog (stickers, decals, name badges, NFC keychains, 3D printed goods, gifts) by keywords. Returns matching products with price range, stock and product page URL.
- **List categories** (`shopping.store_list_categories.get`): All product categories in the AVDEB store with their slugs, for use with browse_category.
- **Store policies** (`shopping.store_get_store_info.get`): Shipping rates and free-shipping threshold, processing and delivery times, current offers, returns, payment and how ordering works at AVDEB.
