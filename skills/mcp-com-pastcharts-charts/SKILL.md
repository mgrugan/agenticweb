# PastCharts

Free daily history of App Store and Google Play top charts and Google Trends searches.

Hosted MCP server `https://pastcharts.com/mcp`, listed in the official MCP registry as `com.pastcharts/charts`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search apps** (`shopping.charts_search_apps.search`): Find apps in the archive by name or developer. Returns store, id and best saved rank. Use the id with get_app_rank_history.
- **Live-data scrapers** (`shopping.charts_list_scrapers.get`): All Wulfcare scrapers on Apify for live data: Google Trends, YouTube, app stores, jobs, hotels, flights and AI search. Takes no arguments.
