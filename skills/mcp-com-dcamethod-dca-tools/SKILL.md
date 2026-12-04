# DCA Method — backtests & calculators

Dollar-cost-averaging backtests on real historical data for crypto, stocks and commodities.

Hosted MCP server `https://dcamethod.com/api/mcp`, listed in the official MCP registry as `com.dcamethod/dca-tools`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List assets supported by the DCA calculators** (`finance.dca_tools_list_assets.get`): Returns every asset dcamethod.com can backtest, with category, calculator URL and whether historical data is available. Optional category filter: crypto, stocks, commodities.
- **Get the DCA Method summary and key links** (`finance.dca_tools_get_method.get`): Returns a concise explanation of the dollar-cost-averaging method plus links to the methodology, calculators and blog.
