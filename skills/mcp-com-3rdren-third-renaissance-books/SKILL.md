# Third Renaissance Books

Independent book imprint: books, author pages, submissions and Differentia newsletter via MCP.

Hosted MCP server `https://mcp.3rdren.com/mcp`, listed in the official MCP registry as `com.3rdren/third-renaissance-books`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Site overview** (`media.third_renaissance_bo_get_site_overview.get`): What this site is, where to find things on it, its main sections and navigation, and related sites in the same network. Call this first.
- **List pages** (`media.third_renaissance_bo_list_pages.get`): List public page URLs from the site's sitemap (or homepage links when there is no sitemap). Filter by a URL substring.
- **Search site** (`media.third_renaissance_bo_search_site.search`): Keyword search over the site's pages. Returns the best-matching URLs with titles and snippets. Scans up to 24 pages per call, preferring pages whose URL matches the query.
