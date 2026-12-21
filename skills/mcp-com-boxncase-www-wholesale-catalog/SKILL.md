# BoxNCase Wholesale Food & Restaurant Supply

Wholesale specialty food & restaurant supply: case pricing, local ZIP delivery & cart checkout.

Hosted MCP server `https://www.boxncase.com/mcp`, listed in the official MCP registry as `com.boxncase.www/wholesale-catalog`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Products** (`places.wholesale_catalog_search_products.search`): Search the BoxNCase wholesale specialty food catalog. Returns products with title, price, vendor, availability, and images. Supports keyword search across product names, descriptions, tags, and vendors.
- **Browse Collections** (`places.wholesale_catalog_browse_collections.get`): Search or list product collections/categories. Collections include chocolate, pasta, spices, oils, cheese, etc.
- **Bottled Water Mineral Analysis** (`places.wholesale_catalog_get_water_analysis.get`): Look up the published mineral analysis of a bottled water (TDS, pH, calcium, magnesium, sodium, bicarbonate, source, carbonation) with source URLs, or compare two waters. Values are mg/L; null means no figure has been published. Call with no arguments to list every water in the database.
