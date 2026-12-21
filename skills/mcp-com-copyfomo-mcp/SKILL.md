# copyfomo: fomo MCP server

fomo MCP server: top fomo traders' PnL, trade history, live trades, hot coins and alerts.

Hosted MCP server `https://www.copyfomo.com/mcp`, listed in the official MCP registry as `com.copyfomo/mcp`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **search fomo traders and coins** (`tools.mcp_search.search`): find fomo traders and coins by name, handle, @x account, $ticker or contract address. use it to resolve a name before the other tools. pump.fun accounts are left out.
- **fomo trader leaderboard** (`tools.mcp_get_leaderboard.get`): the fomo pnl leaderboard: top fomo traders ranked over 1d, 7d or 30d by realized pnl (sort total or realized; unrealized is never added), roi, win rate or copiers. roi and win rate are 30-day figures in every window. optional chain, and fair_play clean or clean_or_watch to keep only those.
- **coins fomo traders are buying** (`tools.mcp_get_hot_coins.get`): the signal feed: coins tracked traders are buying now (memecoins on solana, base, bnb, robinhood chain). window 1h or 24h, optional max market cap. each coin: how many traders and top traders bought, dollars bought and sold, minutes since the first buy, and the first fomo buyers.
- **live fomo trades** (`tools.mcp_get_live_trades.get`): the live tape: the latest buys and sells of fomo traders, newest first. to follow a watchlist, pass traders (up to 25 handles) and the cursor of the previous call as since, once a minute. add wait (up to 25 s) to get the next trade as soon as it lands. also side buy or sell, min_usd.
- **alerts since a cursor** (`tools.mcp_get_alerts.get`): events since a cursor, for alert bots: confluence (several top traders bought the same coin recently), big_trade (one fomo trader bought or sold a large amount) and thesis (a fomo trader posted a thesis). pass the cursor of the previous call as since; without since, the last 15 minutes. thresholds are yours.
- **fomo trader theses** (`tools.mcp_get_theses.get`): the latest or most popular theses (a fomo trader's written reason for holding a coin) of the last 24 h at most, with the coin and the market cap at post.
