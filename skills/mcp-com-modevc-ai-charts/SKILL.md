# Mode VC AI Chart Lab: 38 Empirical AI & Venture Charts

Search and retrieve time-series data across 38 empirical AI adoption and venture research charts.

Hosted MCP server `https://modevc.com/api/mcp/charts`, listed in the official MCP registry as `com.modevc/ai-charts`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Latest Charts from the Mode VC Chart of the Day** (`search.ai_charts_get_venture_chart_of_the_day.get`): Returns the most recent charts from Mode VC's Chart of the Day archive (one new chart per day, mostly AI model, adoption, developer-package and pricing data), newest first, each with its claim, takeaway, URL and cited sources.
- **Search the Chart of the Day Archive** (`search.ai_charts_search_charts.search`): Searches every chart in the Mode VC Chart of the Day archive by keyword over title, claim, takeaway and keywords. Returns claims, takeaways, canonical URLs, markdown endpoints and cited sources. The archive grows by one chart a day; the response states its current size.
