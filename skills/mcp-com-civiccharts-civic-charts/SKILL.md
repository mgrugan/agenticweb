# Civic Charts

Latest official U.S. data for any state or county, with the source and a chart link.

Hosted MCP server `https://mcp.civiccharts.com`, listed in the official MCP registry as `com.civiccharts/civic-charts`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Civic Charts** (`data.civic_charts_search_charts.search`): Find charts and maps of official U.S. data by topic or question, e.g. "gas prices", "rent in Minnesota", "unemployment by state". Returns the best matches with their headline, latest value, source and chart link.
- **Newest data releases** (`data.civic_charts_latest_releases.get`): Official data released most recently (new jobs numbers, prices, drought and more), newest first, each with its headline and chart link.
- **What's new on Civic Charts** (`data.civic_charts_whats_new.get`): Recent new features and datasets on Civic Charts itself (not data releases).
