# History of Market

Read-only U.S. stock market history: S&P 500 since 1928, CAPE, drawdowns, index changes.

Hosted MCP server `https://historyofmarket.com/mcp`, listed in the official MCP registry as `com.historyofmarket/market-history`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Latest readings** (`finance.market_history_get_latest.get`): Current headline readings (value, unit, observation date) for the site's charts: S&P 500 level, Shiller CAPE, forward P/E for the S&P 500, Nasdaq 100, SOX and sector ETFs, VIX, drawdown from the high, breadth, Magnificent 7 weight and more. Pass `id` for one chart, or omit it for all.
- **Calendar-year returns** (`finance.market_history_annual_returns.get`): Calendar-year returns by year with the arithmetic mean and compound annual rate over the complete years in the range. The basis depends on the index and is stated in `basis`: sp500 (from 1928) has both price return and total return (dividends reinvested); ndx and sox are index levels, price return only; xlk, xlf, xly and xlp are fund prices adjusted for dividends, total return only. A basis an index does not have is null. The current year is year-to-date and flagged `ytd`.
- **Recent index performance** (`finance.market_history_index_performance.get`): The latest daily close of a U.S. stock index and its price return over one day, one week, one month, three and six months, the year to date and one, three, five and ten years. Each period gives the start date and the start close it is measured from (the last close on or before the same calendar date that far back; year to date starts from the previous year's final close). Closing figures for the latest settled session, not intraday; dividends are not included.
- **Index additions and deletions** (`finance.market_history_index_changes.get`): Constituent changes with effective date, the company added, the company removed and the reason. sp500 from 2016, ndx from 2020. Newest first.
- **Find a chart or dataset** (`finance.market_history_search_charts.search`): Search the site's charts by topic or question (e.g. "bear markets", "Shiller CAPE", "Nasdaq 100 drawdown", "monthly seasonality"). Returns each chart's title, the question it answers, its page and the dataset path to pass to get_dataset.
