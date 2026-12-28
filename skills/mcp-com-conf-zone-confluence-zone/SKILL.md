# Confluence Zone

Stock analysis, moving-average rule status, backtests and email price alerts (5 languages)

Hosted MCP server `https://conf-zone.com/mcp`, listed in the official MCP registry as `com.conf-zone/confluence-zone`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find a stock or ETF** (`shopping.confluence_zone_search_symbols.search`): Find US or Korean stocks and ETFs on Confluence Zone by name or ticker (e.g. 'nasdaq 3x', '삼성전자', 'TQQQ'). Use when the user gives a company name instead of a ticker. Returns the market and symbol the other tools take, and whether it opens without a login.
- **Economic calendar** (`shopping.confluence_zone_economic_calendar.get`): Use when the user asks what market events are coming up. Confluence Zone calendar of upcoming US and Korean events: FOMC, CPI, jobs report, PPI, PCE, GDP, Bank of Korea rate decisions, market holidays, early closes and options expiry. Times are shown in the timezone of the chosen language.
- **Famous investors' 13F holdings** (`shopping.confluence_zone_guru_13f_holdings.get`): Use when the user asks what Warren Buffett's Berkshire Hathaway or another covered firm holds. Confluence Zone summary of the latest SEC 13F top holdings, new positions and exits of firms run or founded by famous investors. Call without 'guru' to list the available firms.
- **Precomputed backtest questions** (`shopping.confluence_zone_list_backtest_questions.get`): Use when the user asks how an investing rule did in the past. List of Confluence Zone investing questions answered with precomputed backtests, refreshed regularly: monthly investing in QQQ/SPY, leveraged ETF investing and rules (200-day filter, drawdown doubling), moving average touches, dividends and covered calls, Korean account taxes. get_backtest_answer returns one full answer.
- **Strategy articles** (`shopping.confluence_zone_list_strategy_articles.get`): Use when the user asks about an investing method and the article id is not known yet. Lists Confluence Zone articles on investment strategies: famous investors' methods (Buffett, Graham, Lynch, Minervini, O'Neil, Livermore ...), system trading, leveraged ETF strategies, money management and psychology. Each entry has a slug, title and url; get_strategy_article returns the text for a slug.
