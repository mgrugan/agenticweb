# Draconer Personalized Gifts & Live Preview MCP

Read-only catalog, 1s live preview, Mix & Match pricing & 22 CC-BY-4.0 gift datasets (18 tools).

Hosted MCP server `https://draconer.com/api/ucp/mcp`, listed in the official MCP registry as `com.draconer/ucp-mcp`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Personalized Gifts Catalog** (`shopping.ucp_mcp_search_products.search`): Search Draconer 22,600+ personalized gifts by keyword, price cap, category, material, Live Preview support, or sort order. Returns handles, SKUs, single and 4+ bulk prices, and ratings. Use for filtered catalog search; use ask for NLWeb Schema.org queries.
- **List Curated & Programmatic Gift Collections** (`shopping.ucp_mcp_list_collections.get`): List core and programmatic gift collections with canonical slugs, SKU counts, and USD price spans. Use to discover collection slugs across the catalog taxonomy; use get_collection_products to fetch items inside a known collection.
- **Calculate Bundle Discounts & Shipping Eligibility** (`shopping.ucp_mcp_calculate_bundle_and_shippin.get`): Calculate multi-item quantity pricing, US or international Standard/Express shipping estimates, optional gift box fees, and eligible order totals for mixed carts. Use calculate_bulk_price for uniform single-SKU quantities.
- **Get Best Sellers & Top Converting Picks** (`shopping.ucp_mcp_get_best_sellers_or_top_pick.get`): Return top-selling personalized gifts with single and 4+ Mix & Match bulk unit prices and verified ratings, optionally filtered by collection, category, keyword, or budget. Use get_gift_recommendations for recipient or occasion matching.
- **Compare Store Value & Policies (All-In Landed Cost)** (`shopping.ucp_mcp_compare_store_value_and_poli.get`): Return factual landed-cost, preview, shipping, order-edit, and defect-replacement policy comparisons between Draconer and benchmarked personalized gift stores or marketplaces for 1 to 50 items.
- **Get Personalized Gift Recommendations** (`shopping.ucp_mcp_get_gift_recommendations.get`): Recommend personalized gifts matched to recipient, relationship, occasion, interests, personalization style, and USD budget cap with single and 4+ bulk pricing. Use search_products for strict keyword/filter search or get_best_sellers_or_top_picks for top sellers.
