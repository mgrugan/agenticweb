# KerbTape weekend board

Read-only data on Hyperliquid stock, index and pre-IPO perps: closes, weekend gaps, reopens, history

Hosted MCP server `https://kerbtape.com/mcp`, listed in the official MCP registry as `com.kerbtape/weekend-board`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find a market** (`finance.weekend_board_search_markets.search`): Find Hyperliquid markets (HIP-3 stocks, indices, commodities, pre-IPO, and crypto) by name, ticker or alias. Returns coin ids (for example xyz:NVDA) to pass to the other tools.
- **Markets by gap vs last close** (`finance.weekend_board_get_weekend_gaps.get`): The weekend or overnight gap: markets whose home exchange is shut now (nights, weekends, holidays), by their gap vs its last close, largest first, with when real pricing resumes. Markets trading in a real session (cash, extended, overnight) come back apart under moving_now, with their move since the last close, which is not a gap. Optional group: us_stocks, etfs, indices, commodities, korea, japan, china_hk, india, fx, other.
- **Reopen times** (`finance.weekend_board_get_reopen_times.get`): When each market group's real pricing resumes (overnight session, futures, cash open), in UTC and New York time, and each home exchange's session state.
- **Weekend scorecard** (`finance.weekend_board_get_scorecard.get`): The Monday scorecard, as /scorecard leads with it: headline = the weekly scorecard (on how many board markets Hyperliquid's weekend price was closer to the reopen than Friday's close, with the median errors); then, labelled, our posts graded at each market's first real print and the running rate over every weekend. Each with its definition. History, not a forecast.
- **IPO board** (`finance.weekend_board_get_ipo.get`): An IPO board (default ANT, Anthropic): offer range with its filing and source, pricing and first trade dates with their status, and Hyperliquid's pre-IPO market as data.
- **Pre-IPO markets** (`finance.weekend_board_get_preipo_markets.get`): Every pre-IPO perp listed on Hyperliquid's HIP-3 deployers, with mark, implied valuation where a share count is on record, and listing status. Data only.
