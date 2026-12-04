# com.asinrating/asinrating

Read-only Amazon shopping intelligence: Top-100 BSR, product profiles, price history, comparisons.

Hosted MCP server `https://asinrating.com/mcp`, listed in the official MCP registry as `com.asinrating/asinrating`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List Categories** (`shopping.asinrating_list_categories.get`): List the fixed leaf-category registry grouped by parent category. Each leaf carries the product count, complete-profile count and last update time. Use the returned category_id or subcategory_id with the other tools.
- **Search Products** (`shopping.asinrating_search_products.search`): Literal substring search over product title, brand name and model number. Optional category, price and rating filters and explicit sort orders are supported. Natural-language and similarity search are not supported.
