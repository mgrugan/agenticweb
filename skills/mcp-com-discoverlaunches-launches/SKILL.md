# DiscoverLaunches

Search new product launches from indie makers and read their details. Read-only, no auth.

Hosted MCP server `https://discoverlaunches.com/mcp`, listed in the official MCP registry as `com.discoverlaunches/launches`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **search_launches** (`shopping.launches_search_launches.search`): Search products launched on DiscoverLaunches by name, category or use case. Returns up to 10 matches with slug, name, tagline and URL.
- **site_overview** (`shopping.launches_site_overview.get`): Overview of DiscoverLaunches as markdown: key pages, launch guides, categories, free SEO tools and every live product.
