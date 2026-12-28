# Taiwan Economy

Taiwan economic data in English: CPI, business cycle signals, rates, release calendars, NTD rates.

Hosted MCP server `https://app-api.cubelv.com/mcp/taiwan-economy`, listed in the official MCP registry as `com.cubelv/taiwan-economy`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get macro data** (`data.taiwan_economy_get_macro_series.get`): Lists Taiwan and US macroeconomic series (GDP, inflation, employment, trade, policy rates, Treasury yields, crude oil, US dollar indices, Taiwan total return indices) with their latest value, and returns the history of one series. Data comes from the CubeLV Market Data API (https://cubelv.com/en/mcp/taiwan-economy/): each call names a method and passes its arguments in args.
- **Get the economic release calendar** (`data.taiwan_economy_get_release_calendar.get`): Release schedule of Taiwan and US government statistics with actual and previous values once released. Data comes from the CubeLV Market Data API (https://cubelv.com/en/mcp/taiwan-economy/): each call names a method and passes its arguments in args.
- **Get government press releases** (`data.taiwan_economy_get_government_releases.get`): Press releases from Taiwan government agencies, newest first, filterable by keyword and publication dates. Titles and bodies are published in Traditional Chinese. Data comes from the CubeLV Market Data API (https://cubelv.com/en/mcp/taiwan-economy/): each call names a method and passes its arguments in args.
- **Get exchange rates** (`data.taiwan_economy_get_exchange_rates.get`): Daily reference exchange rates of the New Taiwan dollar and other currencies, for one date or a date range. Data comes from the CubeLV Market Data API (https://cubelv.com/en/mcp/taiwan-economy/): each call names a method and passes its arguments in args.
- **Get global market benchmarks** (`data.taiwan_economy_get_global_benchmarks.get`): Closing prices of proxies for gold, crude oil, the US dollar and US stock index futures, published daily values of the S&P 500, Dow Jones, Nasdaq Composite, PHLX Semiconductor index and VIX, and the US stock Fear and Greed Index. Data comes from the CubeLV Market Data API (https://cubelv.com/en/mcp/taiwan-economy/): each call names a method and passes its arguments in args.
