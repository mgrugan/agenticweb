# HowMuchCouldIEarn

Historical DCA and lump-sum results, comparisons and yearly returns for Bitcoin, S&P 500, gold.

Hosted MCP server `https://www.howmuchcouldiearn.com/api/mcp`, listed in the official MCP registry as `com.howmuchcouldiearn/historical-returns`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Monthly investing (DCA) result** (`tools.historical_returns_dca_plan.get`): Answers questions like "What would $100 a month in Bitcoin since 2020 be worth now?". Replays a fixed monthly purchase of one asset at each month-end close from the start month to the end month (default: latest captured month), and returns the total invested, today's value, the multiple, the annualised return (IRR) and what the same plan in the S&P 500 became. Historical, US dollars, price returns (no dividends, fees or taxes). Not investment advice.
- **Rank assets for the same monthly plan** (`tools.historical_returns_rank_assets.get`): Ranks all twelve covered assets (Bitcoin, Ethereum, S&P 500, Nasdaq 100, gold and the Magnificent 7 stocks) for the same monthly amount and start month, best result first. Use it for open "which would have done best" questions; to compare specific assets or a custom period use compare_assets. Assets that start later than the start month begin at their first month. Historical, US dollars, price returns. Not investment advice.
- **One-time investment result** (`tools.historical_returns_lump_sum.get`): Answers questions like "If I had put $10,000 into Nvidia in January 2020, what would it be worth?". Buys once at the start month-end close and holds to the end month (default: latest captured month). Returns value, multiple, total and annualised return (CAGR), the deepest month-end drop along the way (max drawdown) and the same amount in the S&P 500. Use dca_plan for monthly investing. Historical, US dollars, price returns (no dividends, fees or taxes). Not investment advice.
- **Calendar-year returns** (`tools.historical_returns_yearly_returns.get`): Price return of one asset for each complete calendar year from 2015, in US dollars. Use it for "how did gold do in 2022" or to show good and bad years.
- **List covered assets** (`tools.historical_returns_list_assets.get`): Lists the twelve assets the other tools accept, with their id, symbol, ticker, type and the first month of data. Call it first if unsure which asset id to use.
