# HTR Bamboo Product & Inquiry Assistant

Search bamboo products and guides, estimate panel loads, and prepare reviewable RFQs.

Hosted MCP server `https://mcp.htrbamboo.com/mcp`, listed in the official MCP registry as `com.htrbamboo/bamboo-mcp`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **list_product_categories** (`shopping.bamboo_mcp_list_product_categories.get`): List HTR public product families and the number of website product records. Use this to orient a buyer before searching.
- **search_products** (`shopping.bamboo_mcp_search_products.search`): Find HTR Bamboo website products by name, specification or category. Supports English and common Chinese product terms. This is not a stock, price or suitability check.
- **search_procurement_guides** (`shopping.bamboo_mcp_search_procurement_guides.search`): Find public HTR buyer guides, sample and inspection checklists, document scope, shipping guidance, calculators and bounded case studies. Results are references, not order-specific promises.
