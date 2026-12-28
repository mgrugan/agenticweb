# Taiwan Day Trading

Taiwan day trading lookup: eligible stocks, disposition measures, restrictions and break-even cost.

Hosted MCP server `https://app-api.cubelv.com/mcp/taiwan-day-trading`, listed in the official MCP registry as `com.cubelv/taiwan-day-trading`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List securities open to day trading** (`search.taiwan_day_trading_find_day_trade_stocks.search`): Lists the Taiwan securities open to day trading in the current or next session, filtered and sorted by the previous session's figures. The order is not a recommendation. Data comes from the CubeLV Market Data API (https://cubelv.com/en/mcp/taiwan-day-trading/): each call names a method and passes its arguments in args.
- **Get trading restrictions** (`search.taiwan_day_trading_get_trading_restrictions.get`): Lists the Taiwan securities under disposition measures, sell-first suspensions, altered trading or halts, and those about to be. Data comes from the CubeLV Market Data API (https://cubelv.com/en/mcp/taiwan-day-trading/): each call names a method and passes its arguments in args.
