# Agrodiler

Bearings, farm machinery parts and machines for Ukraine and the EU: search, prices, stock, orders.

Hosted MCP server `https://www.agrodiler.com/mcp`, listed in the official MCP registry as `com.agrodiler/catalog`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search agrodiler.com catalog** (`finance.catalog_search_products.search`): Find products in the agrodiler.com catalog (bearings, spare parts for agricultural machinery, agricultural machines) with the same search as the site search box. Use it first whenever the buyer names a bearing designation (6205-2RS, 32010, UC205, GOST 180205), a part number, a size (25x52x15), a brand or a machine model, or asks what is available or in stock; it is the only way to get the handles the other tools need. Do not use it to get the full details or the binding price of a product you already have a handle for (use get_product or quote). Returns up to limit items: handle, section (bear
