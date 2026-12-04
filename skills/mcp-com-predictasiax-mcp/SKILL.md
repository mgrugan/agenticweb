# PredictAsiaX MCP Server

Official PredictAsiaX MCP server: 46 tools for prediction markets, trading and docs search

Hosted MCP server `https://mcp.predictasiax.com/mcp`, listed in the official MCP registry as `com.predictasiax/mcp`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search markets** (`search.mcp_pax_market_search.search`): Search PredictAsiaX markets by keyword or category. Returns a page of markets with prices, volume and status. No credential needed.
- **Top markets by volume** (`search.mcp_pax_markets_top_volume.get`): Markets ranked by traded volume in USDT over their lifetime. No credential needed.
- **List categories** (`search.mcp_pax_category_list.get`): Market categories with the number of markets and traded volume in each. No credential needed.
