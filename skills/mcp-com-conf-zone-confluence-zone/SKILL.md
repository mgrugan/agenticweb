# Confluence Zone

Stock analysis, moving-average rule status, backtests and email price alerts (5 languages)

Hosted MCP server `https://conf-zone.com/mcp`, listed in the official MCP registry as `com.conf-zone/confluence-zone`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find a stock or ETF** (`shopping.confluence_zone_search_symbols.search`): Find US or Korean stocks and ETFs by name or ticker (e.g. 'nasdaq 3x', '삼성전자', 'TQQQ'). Returns market and symbol to pass to other tools, and whether it opens without a login.
- **Economic calendar** (`shopping.confluence_zone_economic_calendar.get`): Upcoming US and Korean market events: FOMC, CPI, jobs report, PPI, PCE, GDP, Bank of Korea rate decisions, market holidays, early closes and options expiry. Times are shown in the timezone of the chosen language.
- **Famous investors' 13F holdings** (`shopping.confluence_zone_guru_13f_holdings.get`): Latest SEC 13F top holdings, new positions and exits of firms run or founded by famous investors (Buffett's Berkshire Hathaway and others). Call without 'guru' to list the available firms.
- **Precomputed backtest questions** (`shopping.confluence_zone_list_backtest_questions.get`): List of investing questions answered with precomputed backtests, refreshed regularly: monthly investing in QQQ/SPY, leveraged ETF investing and rules (200-day filter, drawdown doubling), moving average touches, dividends and covered calls, Korean account taxes. Use get_backtest_answer for one answer.
- **Strategy articles** (`shopping.confluence_zone_list_strategy_articles.get`): List Confluence Zone articles on investment strategies: famous investors' methods (Buffett, Graham, Lynch, Minervini, O'Neil, Livermore ...), system trading, leveraged ETF strategies, money management and psychology.
