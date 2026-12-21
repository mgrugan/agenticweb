# CartMavo Coupons

Coupon codes tested at real store checkouts for 2,000+ US stores. Find, check and compare codes.

Hosted MCP server `https://mcp.cartmavo.com/mcp`, listed in the official MCP registry as `com.cartmavo/coupons`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find stores** (`shopping.coupons_list_stores.get`): Find stores in the CartMavo catalog by what they sell or by name, for example query="running shoes", "protein powder", "VPN" or "Lensmart". Optional `category` (see list_categories). By default only stores that currently have a tested code are listed; set only_with_codes=false to include every store.
- **List categories** (`shopping.coupons_list_categories.get`): List store categories with how many stores (and stores with tested codes) each has.
