# Kote Charts — Bitcoin on-chain analytics

Bitcoin on-chain analytics API & MCP server, new data every block: MVRV, SOPR, exchange/whale flows

Hosted MCP server `https://kotecharts.com/api/v1/mcp`, listed in the official MCP registry as `com.kotecharts/charts`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List charts** (`developer.charts_list_charts.get`): Discover which Bitcoin on-chain metrics exist. Returns every public chart with id, title, one-line blurb, category and formula. Call this FIRST to find a chart id (e.g. "mvrv", "exchange", "whale"), then use describe_chart / get_chart / get_latest with that id. Read-only, no side effects; the human page of each chart is https://kotecharts.com/c/{id}.
