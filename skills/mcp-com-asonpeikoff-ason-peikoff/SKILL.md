# Ason Peikoff

Personal site of Ason Peikoff, writer and applied data scientist: biography, work and links via MCP.

Hosted MCP server `https://mcp.asonpeikoff.com/mcp`, listed in the official MCP registry as `com.asonpeikoff/ason-peikoff`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Site overview** (`data.ason_peikoff_get_site_overview.get`): What this site is, where to find things on it, its main sections and navigation, and related sites in the same network. Call this first.
- **List pages** (`data.ason_peikoff_list_pages.get`): List public page URLs from the site's sitemap (or homepage links when there is no sitemap). Filter by a URL substring.
- **Search site** (`data.ason_peikoff_search_site.search`): Keyword search over the site's pages. Returns the best-matching URLs with titles and snippets. Scans up to 24 pages per call, preferring pages whose URL matches the query.
