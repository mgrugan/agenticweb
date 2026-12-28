# Poker Equity Calculator & Preflop GTO Charts - BeyondGTO

Hold'em equity calculator (preflop and on a board) plus solver GTO preflop charts and ranges.

Hosted MCP server `https://beyondgto.com/mcp`, listed in the official MCP registry as `com.beyondgto/poker-charts`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List preflop charts** (`tools.poker_charts_list_preflop_charts.get`): Lists the preflop charts that can be looked up: push/fold charts, opening ranges and defense ranges, with the games, stack depths and seats each one covers. Call this first when unsure which stack depths or seats exist.
- **Get a defense range** (`tools.poker_charts_get_defense_range.get`): Returns the solver range for facing a single open raise in 6-max no-limit hold'em cash at 100 big blinds: which hands call, 3-bet or fold, for one seat against one earlier opener (for example the big blind against a button open).
