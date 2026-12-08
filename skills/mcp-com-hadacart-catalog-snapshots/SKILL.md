# Hadacart KR/US product search and purchase links

Search KR/US products, dated options and unit prices; original merchant affiliate purchase links.

Hosted MCP server `https://hadacart.com/api/catalog/mcp`, listed in the official MCP registry as `com.hadacart/catalog-snapshots`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **find_buying_guides** (`shopping.catalog_snapshots_find_buying_guides.search`): Find KR/US buying guides by keywords and destination. Returns dated comparisons, exact product references and cited FAQ answers; an unsupported question is not a product fact. Use find_purchase_candidates for the buyer's chosen constraints.
- **search_products** (`shopping.catalog_snapshots_search_products.search`): Search merchant catalogs by keywords or exact identifiers. Set affiliateLinkedOnly=true for recorded issued links. Use find_purchase_candidates with buyer destination and currency for a purchase route.
