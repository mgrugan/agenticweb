# Gizugo

Compare products from brand-owned stores, not Amazon: specs, prices, stock. No key, read-only.

Hosted MCP server `https://gizugo.com/mcp`, listed in the official MCP registry as `com.gizugo/shopping`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **list_verticals** (`finance.shopping_list_verticals.get`): List the product categories (verticals) in the catalog with product counts.
- **search_products** (`finance.shopping_search_products.search`): Search direct-to-consumer product listings from brand-owned stores. Returns price, stock, vendor, and checkout type. Use get_product for buy links and fulfillment details.
- **list_vendors** (`finance.shopping_list_vendors.get`): List vendors (brands/sellers) with country and product counts.
