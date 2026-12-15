# OpenData Best Web Intelligence (x402 USDC)

Web data from 170 sources: 5 entry tools, 298 paid endpoints, x402 USDC per row

Hosted MCP server `https://x402.opendata.best/via/registry/mcp`, listed in the official MCP registry as `best.opendata.x402/web-intelligence`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List data source categories** (`data.web_intelligence_list_categories.get`): List the categories of the data source catalog with how many sources each has. Use a category with search_sources to narrow the catalog. Free.
- **Search available data sources** (`data.web_intelligence_search_sources.search`): Search the catalog of live web data sources by keyword and optional category. Every word must match a source's name, title, category or description, so use a site or category word (maps, jobs, hotels, amazon), not the thing being looked for. An empty query returns sources in name order up to limit (at most 50, no paging), so add a category to see the rest. Returns each source's endpoints with their price per row in USDC micro-units (1,000,000 = 1 USDC) and the row limit. Free.
