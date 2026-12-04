# KeebFinder

Search keyboards, switches and keycaps, compare store prices and get deals. Free, no API key.

Hosted MCP server `https://keeb-finder.com/api/mcp`, listed in the official MCP registry as `com.keeb-finder/keebfinder`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search products** (`shopping.keebfinder_search_products.search`): Search KeebFinder mechanical keyboards, switches or keycaps by text and specs. Prices are USD and refreshed daily across 40+ stores. Returns compact summaries without full specs or store-by-store offers. When a product is out of stock, lowestPriceUsd is the last known price. keebfinderScore is KeebFinder's own rating of the product.
- **Find deals** (`shopping.keebfinder_find_deals.search`): Products that are on sale or at their all-time low price right now, biggest discount first. Filter by category, brand, store and price.
