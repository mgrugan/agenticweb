# Nestphones

Phone, tablet and smartwatch specs with Algerian prices in DZD, comparisons and articles.

Hosted MCP server `https://nestphones.com/mcp`, listed in the official MCP registry as `com.nestphones/devices`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **search_devices** (`tools.devices_search_devices.search`): Search published Nestphones devices by name or brand. Returns up to 10 matches, prices in Algerian dinars (DA), key specs and device URLs.
- **browse_devices** (`tools.devices_browse_devices.get`): Browse published devices using the same filters as the site. Price bands are in Algerian dinars (DA); unknown prices remain null. Returns 10 devices per page.
- **list_brands** (`tools.devices_list_brands.get`): List enabled device brands with exact brand slugs and URLs for filtering and browsing.
- **list_blog_articles** (`tools.devices_list_blog_articles.get`): Find Nestphones blog articles in the requested language by title, excerpt or tag. Returns up to 9 summaries and URLs per page; follow a URL to read the full article.
