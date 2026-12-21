# Mediawax MCP Server

Read-only access to the public Mediawax product catalogue and pricing.

Hosted MCP server `https://api.mdwx.be/mcp`, listed in the official MCP registry as `be.mediawax/mcp`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Mediawax products** (`shopping.mcp_search_products.search`): Search the public Mediawax product catalogue. You can filter by a search term and/or category. Returns product information and available pricing. Check effective_from before presenting a price as currently applicable.
- **List Mediawax product categories** (`shopping.mcp_list_categories.get`): List all product categories published in the public Mediawax product catalogue.
