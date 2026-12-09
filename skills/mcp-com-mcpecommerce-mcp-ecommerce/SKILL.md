# MCP Ecommerce

Directory and matchmaker of MCP servers for e-commerce, with guides and a glossary. Read-only.

Hosted MCP server `https://mcpecommerce.com/mcp`, listed in the official MCP registry as `com.mcpecommerce/mcp-ecommerce`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List e-commerce platforms** (`shopping.mcp_ecommerce_list_platforms.get`): List the e-commerce platforms covered (Shopify, WooCommerce, BigCommerce, Magento 2, Magento 1, PrestaShop, Shopware, Wix, Squarespace, custom) with their MCP support status and how many MCP options each has.
- **Get MCP support for a platform** (`shopping.mcp_ecommerce_get_platform.get`): Full detail for one e-commerce platform: MCP status, summary, every known MCP option (official and community) with access level and caution, where to start, and FAQ.
- **List MCP servers for e-commerce** (`shopping.mcp_ecommerce_list_servers.get`): Browse the directory of MCP servers relevant to online stores and agencies. Filter by category, access level, vendor-published only, or a free-text query. Returns summaries; use get_server for depth.
- **Match MCP servers to a store** (`shopping.mcp_ecommerce_match_servers.get`): The site's matchmaker. Given an e-commerce platform and optional goals, return the MCP servers that fit (official first, read-only first), with honest gaps where nothing exists yet.
- **Search guides** (`shopping.mcp_ecommerce_search_guides.search`): Search the site's plain-English guides on MCP for e-commerce (connecting Claude or ChatGPT to Shopify, Google Ads, Meta Ads, GA4, security, agencies, agentic commerce). Returns each guide's short answer; use get_guide for the full text.
- **Look up a term** (`shopping.mcp_ecommerce_lookup_term.search`): Plain-English definitions of MCP, e-commerce, advertising, analytics and tracking terms (MCP server, OAuth, prompt injection, POAS, ROAS, CAPI, GA4, SKU, LTV and about 160 more).
