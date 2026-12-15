# Datamainstay Product Discovery Exchange

Search source-backed public manufacturer products and technical evidence.

Hosted MCP server `https://products.datamainstay.com/mcp`, listed in the official MCP registry as `com.datamainstay.products/product-discovery`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search products** (`shopping.product_discovery_search_products.search`): Search published local public products. External results are separate and not locally approved. External search requires include_external=true, a specific supplier_id and share_query=true after authorization to share a nonconfidential query. No pricing, stock or compliance guarantee.
