# Be Sew Bizzy

Search Be Sew Bizzy's quilt fabrics and sewing supplies: prices, sales, stock, classes and hours.

Hosted MCP server `https://besewbizzy.com/api/mcp`, listed in the official MCP registry as `com.besewbizzy/shop`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search the shop** (`finance.shop_search.search`): Search Be Sew Bizzy's products (quilt fabric, notions, patterns, embroidery supplies) by name, maker, collection, color or SKU. Returns ids to pass to fetch for price, sale, stock and colors.
- **Search products** (`finance.shop_search_products.search`): Search the shop's products by name, maker, collection, color or SKU — every word must match. Returns price, sale price, whether it's per yard, stock, colors and the product url.
- **Upcoming classes and events** (`finance.shop_list_classes.get`): Upcoming class and event sessions at the shop, soonest first, with date, time, price, instructor and url.
- **Store hours** (`finance.shop_get_store_info.get`): The shop's posted opening hours and whether it is open right now.
