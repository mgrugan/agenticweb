# LicenseSaaS

Search and list software for licensing and white-labeling deals; message sellers and buyers.

Hosted MCP server `https://licensesaas.com/mcp`, listed in the official MCP registry as `com.licensesaas/marketplace`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List filter values** (`search.marketplace_list_filters.get`): Valid filter values (with live listing counts) for category, industry, license_type, white_label_level deal_type and product_type.
- **Search listings** (`search.marketplace_search_listings.search`): Search published software listings available to license or white-label. All filters optional; use values from list_filters.
- **Search buyer requests** (`search.marketplace_search_buyer_requests.search`): Search active buyer requests (what agencies, resellers and operators want to license).
- **Get listing schema** (`search.marketplace_get_listing_schema.get`): Every listing field with type, limits, allowed values (categories, industries) and guidance, plus licence types and white-label levels.
- **Get buyer request schema** (`search.marketplace_get_buyer_request_schema.get`): Every buyer-request field with type, limits and allowed values (categories, industries).
