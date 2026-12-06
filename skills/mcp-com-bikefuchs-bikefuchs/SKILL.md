# Bikefuchs — Bike Parts Price Comparison

Bike parts price comparison (brake pads, chains, tyres) with cart optimizer incl. shipping, DE & AT

Hosted MCP server `https://mcp.bikefuchs.com/mcp`, listed in the official MCP registry as `com.bikefuchs/bikefuchs`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Bike Products** (`shopping.bikefuchs_search_product.search`): Search for bicycle parts, components, accessories, and cycling clothing by name, brand, or model number. Returns matching products sorted cheapest-first, each with its price, stock status, EAN barcode, and a direct purchase link. Supports DE and AT pricing. If you already have a product's EAN, use get_best_price instead.
- **Get Shop Overview** (`shopping.bikefuchs_get_shop_info.get`): Return an overview of the supported shops, including their shipping cost tiers, free-shipping thresholds, and supported countries (DE and AT).
