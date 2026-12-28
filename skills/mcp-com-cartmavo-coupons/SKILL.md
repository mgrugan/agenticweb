# CartMavo Coupons

Coupon codes tested at real store checkouts for 2,000+ US stores. Find, check and compare codes.

Hosted MCP server `https://mcp.cartmavo.com/mcp`, listed in the official MCP registry as `com.cartmavo/coupons`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find stores** (`shopping.coupons_list_stores.get`): Look up online stores in the CartMavo catalog by product type or by store name, for example "running shoes", "desk lamp" or "dog bed". Returns each store's name, website, category and number of tested coupon codes. `category` is optional and comes from list_categories. By default only stores that currently have a tested code are returned; set only_with_codes to false to include every store. This is a read-only lookup: it does not buy anything, contact the store or save the search.
- **List categories** (`shopping.coupons_list_categories.get`): List store categories with how many stores (and stores with tested codes) each has.
