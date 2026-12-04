# Black Label Bots Website MCP

Search and read public Black Label Bots pages with source URLs.

Hosted MCP server `https://blacklabelbots.com/mcp`, listed in the official MCP registry as `com.blacklabelbots/site-mcp`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **site_info** (`search.site_mcp_site_info.get`): What Black Label Bots (blacklabelbots.com) is, with links to its sitemap, docs, contact and every discovery document.
- **search_pages** (`search.site_mcp_search_pages.search`): Find pages on blacklabelbots.com by words in their URL path (sitemap search). Returns URLs with a match score.
- **list_products** (`search.site_mcp_list_products.get`): Everything an agent can buy from Black Label Bots, with Stripe-verified prices, billing terms, delivery and live availability.
