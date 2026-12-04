# com.potomacledger/trades

Stock trades of U.S. Congress & executive-branch officials, with conflict flags. Read-only.

Hosted MCP server `https://potomacledger.com/mcp`, listed in the official MCP registry as `com.potomacledger/trades`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **search_trades** (`finance.trades_search_trades.search`): Search disclosed trades by person, ticker, branch, role (Senate/House/title), buy/sell, conflict flag, minimum dollar amount, and date window. Returns newest first.
- **list_recent_trades** (`finance.trades_list_recent_trades.get`): The most recently disclosed trades — newest first. Accepts the same branch/role/since/until/type filters as search_trades so an agent can scope to a chamber or window in one call.
- **list_conflicts** (`finance.trades_list_conflicts.get`): Trades flagged as a potential conflict (company sector overlaps the official's committee or agency). Accepts branch/role/since/until filters.
- **aggregates** (`finance.trades_aggregates.get`): Summary stats over the filtered set: totals, branch split, most-active officials, top tickers bought/sold (per individual stock), top sectors bought/sold, potential conflict count, date range. Accepts the same branch/role/since/until/type/ticker filters as search — pass branch=congress + role=Senate + since=YYYY-MM-DD to scope. Use this BEFORE paginating search_trades when you only need ranked counts.
