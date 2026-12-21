# Mi Socks Commerce MCP

Search Mi Socks non-binding 80% cotton comfort socks, compare fit specs, shipping, and checkout.

Hosted MCP server `https://mcp.misocks.co/mcp`, listed in the official MCP registry as `co.misocks/mcp`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Mi Socks Catalog** (`search.mcp_search_catalog.search`): Search live Mi Socks everyday non-binding crew and knee-high comfort socks (1-, 3-, 6-, and 12-pair packs) by keyword, length, pack_size, color, size, or max_price.
- **Recommend Mi Socks by Fit and Use Case** (`search.mcp_recommend_socks.get`): Get claims-safe everyday comfort sock recommendations by use case (wide-calf, non-binding, travel, nursing-shifts, pregnancy, recovery, seniors, sensitive-feet, caregiver-bulk, everyday) and US shoe size.
- **Resolve Exact Variant, Size, Color and Pack** (`search.mcp_resolve_variant.get`): Map length, pack size (1/3/6/12), color/mix, and M/L/XL or US shoe size to an exact live Shopify variant_id, SKU, live price, stock availability, and checkout handoff URL.
- **Check Live Inventory and Pricing** (`search.mcp_check_inventory_pricing.get`): Check live Shopify pricing and in-stock status for up to 20 SKUs, product handles, or variant IDs (or summarize all 8 canonical packs when omitted).
- **Calculate Multi-Pack Pricing and Savings** (`search.mcp_calculate_pack_pricing.get`): Calculate exact 1-, 3-, 6-, and 12-pair pack pricing, per-pair cost, savings vs single pairs, and landed totals with US/CA/GB/AU shipping thresholds.
- **Estimate Shipping Rates and Eligibility** (`search.mcp_estimate_shipping.get`): Estimate live shipping cost, Priority USPS Direct option, free shipping threshold ($35 US, $39 CA/GB, $49 AU), and regional eligibility (checks US 48+DC vs excluded AK/HI/territories).
