# Bonne Mesure

Search furniture and lighting across brands by size, material and price, measured the same way.

Hosted MCP server `https://bonnemesure.com/mcp`, listed in the official MCP registry as `com.bonnemesure/furniture`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search furniture** (`shopping.furniture_search.search`): Search furniture and lighting across brands in plain words. Sizes in inches, materials, colors, styles, brands and price limits are understood, e.g. 'walnut dresser under 60 inches wide' or 'round dining table 48 inches'. Returns up to 10 products with ids, Bonne Mesure page URLs, size and price.
- **Typical sizes for a category** (`shopping.furniture_size_guide.get`): Typical dimensions for one category of furniture or lighting: the median and middle 80% of each measurement, then medians by type (for example sofa, sectional and loveseat, or round and rectangular tables) and by brand, with starting prices.
