# FinLit Indian stock data

Free, read-only Indian stock, mutual fund and market data from company filings and exchange prices.

Hosted MCP server `https://finlitventures.com/mcp`, listed in the official MCP registry as `com.finlitventures/finlit`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search companies** (`finance.finlit_search_stocks.search`): Find listed Indian companies by name or symbol. Returns symbol, name and BSE code.
- **Quarter results** (`finance.finlit_get_quarter_results.get`): Which companies announced results for a quarter or on a date, with each announcement's status: a list of announcements, without the companies' figures. Growth figures are withheld, as on the free website.
- **Results calendar** (`finance.finlit_get_results_calendar.get`): Companies due to announce quarterly results in the next few days, soonest first.
- **Stock screener** (`finance.finlit_screen_stocks.get`): Filter listed companies on the free FinLit screener metrics (market cap, price, P/E, ROE, ROCE, margins, growth, debt, returns). Each filter is {min, max} in the metric's unit.
- **Market overview** (`finance.finlit_get_market_overview.get`): Index levels and day change (Nifty, Sensex, sector indices) with their P/E and P/B, and the India economy headline figures (inflation, GDP, and others) the website shows.
- **FII and DII flows** (`finance.finlit_get_fii_dii_flows.get`): Daily net buying and selling by foreign (FII) and domestic (DII) institutions in the cash market, in Rs crore, with ready month and period totals; each figure names its source (NSE provisional or NSDL) and each total what it sums.
