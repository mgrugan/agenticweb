# The Vinelist

Search over 60,000 Australian wines, and read wines, regions, wineries and grapes

Hosted MCP server `https://thevinelist.com.au/mcp`, listed in the official MCP registry as `au.com.thevinelist/wine`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Australian wines** (`search.wine_search_wines.search`): Search The Vinelist's Australian wines by words (wine or winery name, grape, region, style) and filters. Returns up to 10 wines a page with their winery, region, type, score out of 100 and a link. Use get_wine for a wine's details.
- **Every wine region** (`search.wine_list_regions.get`): Every Australian wine region on The Vinelist, by state, with how many wines and wineries each has.
