# Local Trades Kit

US data for home-service trades: service-area ZIPs, seasonal demand, review timing, service pages.

Hosted MCP server `https://mcp.modernmustardseed.com/trades-kit`, listed in the official MCP registry as `com.modernmustardseed/trades-kit`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List trades** (`data.trades_kit_list_trades.get`): List every trade the kit covers with its id, common names it matches, its 2022 NAICS industry code and its job type ids. Static reference.
