# CacheBy

Search lab reagents, antibodies and supplies sold in Korea by name, brand, part no. or CAS (KRW).

Hosted MCP server `https://api.cacheby.com/mcp`, listed in the official MCP registry as `com.cacheby/search`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search products** (`search.search_search_products.search`): Search lab reagents and research supplies on CacheBy (Korean B2B marketplace for researchers). Query can be a product name (Korean or English), brand, part number, or CAS number. Returns up to 24 products per page with prices in KRW and a product page URL.
