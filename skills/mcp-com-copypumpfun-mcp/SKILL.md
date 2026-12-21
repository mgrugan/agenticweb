# copypump: pump.fun MCP server

pump.fun MCP server: top traders PnL, live trades, alerts, smart money flow, backtests and bags.

Hosted MCP server `https://www.copypumpfun.com/mcp`, listed in the official MCP registry as `com.copypumpfun/mcp`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search pump.fun traders** (`tools.mcp_search.search`): find pump.fun traders by name, @x handle, pump.fun username or wallet address. call this first when the user names a trader; the other tools take the wallet it returns.
- **pump.fun PnL leaderboard** (`tools.mcp_get_leaderboard.get`): the pump.fun pnl leaderboard: top traders ranked by usd profit over 24h, 7d or 30d, with their x handle, followers, page and copy link. use it to answer "who are the best pump.fun traders".
- **Live trades of top pump.fun traders** (`tools.mcp_get_live_trades.get`): the live tape: every buy and sell the top pump.fun traders make, newest first, with trader, coin, size and transaction. filter by traders, coin, side or minimum size. pass the returned cursor back as since to get only new trades.
- **pump.fun smart money alerts** (`tools.mcp_get_alerts.get`): alerts from the top pump.fun traders' trades: clusters (2, 3, then 5 top traders buying the same coin within 60 min) and big buys and sells (from $2,000). poll it with the returned cursor as since: once a minute is plenty.
- **pump.fun smart money flow** (`tools.mcp_get_money_flow.get`): where the top pump.fun traders put their money over the last 1 to 24 hours: coins with the biggest net buys, the biggest net sells and the most distinct buyers. use it for "what is smart money buying / selling on pump.fun".
- **Coins top traders hold** (`tools.mcp_get_hot_coins.get`): the coins the current top 15 pump.fun traders (24h) hold right now, sorted by how many of them hold each coin, with who holds it and how much. use it for "what are top traders holding on pump.fun".
