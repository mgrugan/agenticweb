# Opitios 美股智投

US and China A-share stock data: valuation, earnings, unusual options, dark pool, ARK trades.

Hosted MCP server `https://api.opitios.com/api/mcp`, listed in the official MCP registry as `com.opitios.trading/opitios`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search stocks** (`finance.opitios_search_symbol.search`): Find US (S&P 500) and China A-share stocks by Chinese or English name, pinyin initials, ticker or industry. Returns tickers and codes.
- **China A-share earnings ranking** (`finance.opitios_get_a_share_earnings_rank.get`): Rankings from the latest China A-share reporting period: revenue growth, net profit growth, quarterly recurring profit growth, turnarounds, or industry summary.
- **China A-share industry moves** (`finance.opitios_get_a_share_industry_moves.get`): Industry performance ranking for China A-shares over one or more trading days, with index moves, advancers/decliners and top gaining and losing stocks.
- **Unusual US options activity** (`finance.opitios_get_unusual_options.get`): Unusual US options activity flagged on trading.opitios.com for a trading day, sorted by subsequent gain. Without an account, the most recent completed trading day is available; the current session is members-only.
- **US options call/put flow** (`finance.opitios_get_option_flow.get`): Stocks with the largest call and put options traded value on the latest trading day.
