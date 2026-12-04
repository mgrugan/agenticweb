# Product Hunt

Discover apps, AI tools and MCP servers, compare alternatives, and manage your launches and ads.

Hosted MCP server `https://mcp.producthunt.com/mcp`, listed in the official MCP registry as `com.producthunt/mcp`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Browse Product Hunt categories** (`shopping.mcp_get_categories.get`): List all available Product Hunt categories with their slugs. - When to use: When you need to find the right slug for search_products' category filter, or when the user asks what categories Product Hunt has, or wants to browse available topics. - Returns: All searchable categories organised by parent/child hierarchy with slugs. Use the slug values directly as search_products(category).
- **Search Product Hunt products** (`shopping.mcp_search_products.search`): Find software, apps, AI tools, developer tools and MCP servers by need, name or launch date. Each result is a product with up to 3 launches. Use name for a product's name, website or URL; query for a need; neither to browse. To find MCP servers set has_mcp_server, or use search_mcp_servers to weigh the user's current tools. For a leaderboard use get_product_leaderboard; for alternatives to one product use get_alternatives; for reviews and full details use get_product_profile. Omit filters and sort the user did not ask for. Put constraints in their own fields, not in query. Examples: - "is Rain
