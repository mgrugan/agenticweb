# com.boothcheck/boothcheck

What a stock price is betting on: implied growth, duration, and margin, read from SEC filings.

Hosted MCP server `https://boothcheck.com/api/mcp`, listed in the official MCP registry as `com.boothcheck/boothcheck`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Most stretched bets** (`shopping.boothcheck_most_stretched.get`): Rank US stocks by how much growth is already baked into their price (implied operating-income growth from a reverse-DCF read of the current price). Returns the top N with the growth and duration each price assumes (plus any held margin input). Not a sell list — a ranking of where the bar to clear is highest.
- **Coverage list** (`shopping.boothcheck_list_coverage.get`): Inventory of US tickers with an implied-expectations model record, with its resolution level (whole-company, segment, financials, REIT, and kin). Model-record coverage does not guarantee a published priced-in decomposition or completed narrative report. Paginated at 100; inventory cached for up to one hour.
