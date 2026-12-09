# Chexlow Public Catalog

Search fashion, beauty, and sports products and compare live store prices across retailers.

Hosted MCP server `https://chexlow.com/mcp`, listed in the official MCP registry as `com.chexlow/catalog`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **list_stores** (`shopping.catalog_list_stores.get`): Browse the public store directory, with declared origins, shipping coverage and store hub URLs. Offer counts are not a complete per-store product inventory.
- **search_guides** (`shopping.catalog_search_guides.search`): Browse or literally search titles and summaries in the site's published guide index. Editorial advice is not a live price quote; read get_guide for the article and search products separately.
- **get_categories** (`shopping.catalog_get_categories.get`): List categories actually served by this storefront's public comparison catalog.
