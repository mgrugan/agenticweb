# kari catalog

kari shoe and accessory stores in Russia, Kazakhstan, Belarus: search, prices, stores, size stock

Hosted MCP server `https://mcp.kari.com/mcp`, listed in the official MCP registry as `com.kari/catalog`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find city** (`shopping.catalog_find_city.search`): Find a city where kari operates by part of its name. Returns up to 10 cities with city_id.
- **Search products** (`shopping.catalog_search_products.search`): Search the kari catalog (shoes, clothing, bags, accessories) with filters. Returns products with price, size range and a link to the website. sizes is the size range of the model, not stock: check stock with get_product or check_availability.
