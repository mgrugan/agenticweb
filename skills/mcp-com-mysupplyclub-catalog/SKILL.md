# SupplyClub Catalog

SupplyClub wholesale eco-friendly foodservice packaging catalog: search, product detail, categories.

Hosted MCP server `https://mysupplyclub.com/api/mcp`, listed in the official MCP registry as `com.mysupplyclub/catalog`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search SupplyClub catalog** (`shopping.catalog_search_products.search`): Search the SupplyClub catalog of eco-friendly foodservice packaging and supplies. Returns matching products with pricing, case configuration, and eco attributes, plus facets listing valid brand/material/category filter values for refinement.
- **List SupplyClub categories** (`shopping.catalog_list_categories.get`): The catalog taxonomy: every category with its level (parent, primary, sub), product count, and storefront URL. The `category` filter of search_products accepts only PRIMARY-level names; parent and sub levels are for navigation and their `url`. `search_filter_value` is the exact value the `category` filter of search_products accepts, or null when the level is not filterable.
