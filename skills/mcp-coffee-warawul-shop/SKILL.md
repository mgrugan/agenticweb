# Warawul Coffee

Search Berlin-roasted specialty coffee and brewing gear from Warawul Coffee and build cart links.

Hosted MCP server `https://warawul.coffee/mcp`, listed in the official MCP registry as `coffee.warawul/shop`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search products** (`search.shop_search_products.search`): Search the in-stock catalog by keywords (origin, process, tasting notes, brew method, product name, brand). Empty query lists everything. Returns products with price-from and URL; call get_product for variants.
