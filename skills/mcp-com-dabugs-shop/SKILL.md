# DABUGS Shop

Shop DABUGS Vietnamese Y2K women's fashion: search, sizes, quote and place COD/bank/VNPAY orders.

Hosted MCP server `https://dabugs.com/mcp`, listed in the official MCP registry as `com.dabugs/shop`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search DABUGS products** (`shopping.shop_search_products.search`): Search the DABUGS catalog (women's tops, skirts, jeans, shorts…). Returns handle, title, category, price/finalPrice in VND, colors, sizes, inStock, url, image.
- **Find province / ward** (`shopping.shop_find_address.search`): Look up official Vietnamese province and ward/commune names (2-level system since 07/2025, same list the courier uses). Without province: list the 34 provinces. With province (+ optional query): list/search its wards. Use it when prepare_checkout returns unknown_province / unknown_ward.
- **Store policies** (`shopping.shop_get_store_policies.get`): Shipping, returns/exchange, payment methods, contact information and the promotions running right now (bundle sets, buy-more discounts, free gift thresholds).
