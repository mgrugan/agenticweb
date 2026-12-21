# SpeedyPR

Free press release distribution: browse, search and read published press releases via MCP.

Hosted MCP server `https://mcp.speedypr.co/mcp`, listed in the official MCP registry as `co.speedypr/speedypr`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Site info** (`search.speedypr_site_info.get`): What this site is, its main sections and how to use this MCP server. Call this first.
- **List pages** (`search.speedypr_list_pages.get`): List public page URLs from the site's sitemap (or homepage links when there is no sitemap). Filter by a URL substring.
- **Search site** (`search.speedypr_search_site.search`): Keyword search over the site's pages. Returns the best-matching URLs with titles and snippets.
