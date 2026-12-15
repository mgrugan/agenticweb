# Kairotick market data

Free trading data: economic calendar, measured news reactions, COT, rates, prop firm news rules.

Hosted MCP server `https://kairotick.com/mcp`, listed in the official MCP registry as `com.kairotick/market-data`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Economic calendar (official release dates)** (`finance.market_data_get_economic_calendar.get`): Use when a trader asks which economic releases (CPI, jobs report/NFP, Fed and other central bank decisions, GDP, PPI, retail sales, jobless claims...) come out on given days. Returns each release with its UTC time, publisher, the official source URL and the Kairotick page. Covers the United States, euro area, United Kingdom, Canada, Australia and China. Range at most 31 days.
- **Central bank interest rates and next decisions** (`finance.market_data_get_central_bank_rates.get`): Use when a trader asks for the current policy rate of the Fed, ECB, Bank of England, Bank of Japan, Swiss National Bank, Bank of Canada or Reserve Bank of Australia, when it last changed, or when the next rate decision is. Each rate is read from the bank's own published data.
- **Live market snapshot (currency strength, prices, forex open)** (`finance.market_data_get_live_market.get`): Right now: the strength of the 8 major currencies (average % change against the other 7 since the previous daily close and over the last hour, strongest first), the last price and change of 13 markets (dollar index, EUR/USD, GBP/USD, USD/JPY, gold, silver, WTI oil, S&P 500, Nasdaq 100, Dow, US 10-year yield, Bitcoin, Ethereum), and whether the forex market is open. Delayed quotes.
