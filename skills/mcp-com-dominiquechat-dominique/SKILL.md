# Dominique

Dominique multi-model AI chat: plans, runs models, synthesizes one answer via MCP.

Hosted MCP server `https://agents.dominiquechat.com/mcp`, listed in the official MCP registry as `com.dominiquechat/dominique`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Site overview** (`tools.dominique_get_site_overview.get`): What this site is, where to find things on it, its main sections and navigation, and related sites in the same network. Call this first.
- **List pages** (`tools.dominique_list_pages.get`): List public page URLs from the site's sitemap (or homepage links when there is no sitemap). Filter by a URL substring.
- **Search site** (`tools.dominique_search_site.search`): Keyword search over the site's pages. Returns the best-matching URLs with titles and snippets. Scans up to 24 pages per call, preferring pages whose URL matches the query.
