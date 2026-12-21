# hypercopy: Hyperliquid MCP server

Hyperliquid MCP server and API: top traders, wallets, order book, funding, liquidations. No key.

Hosted MCP server `https://www.hypercopy.co/mcp`, listed in the official MCP registry as `co.hypercopy/mcp`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search traders and markets** (`media.mcp_search.search`): start here to resolve what the user typed: a coin or ticker (btc, $hype, tsla, gold), a market name, a trader's display name or a 0x wallet address. returns matching hyperliquid markets and traders with the id the other tools take.
- **Hyperliquid top traders leaderboard** (`media.mcp_get_leaderboard.get`): the best hyperliquid perp traders to copy, ranked by pnl or roi over a window, with score, win rate, style tags, drawdown and the coins they trade. only copyable traders are listed (real accounts, $10k or more, no market makers). use it when the user asks who the best or most profitable hyperliquid traders are.
- **Hyperliquid perp markets** (`media.mcp_get_markets.get`): list hyperliquid perp markets (crypto, and hip-3 stocks, indices, commodities, fx) with price, 24h change, volume, open interest, funding and max leverage. use it for top movers, the biggest markets, or every market of a category.
- **Hyperliquid funding rates** (`media.mcp_get_funding_rates.get`): the hyperliquid perps paying the highest and the lowest (most negative) funding right now, hourly and annualized, among markets with real volume. use it for funding arbitrage or carry questions.
- **Hyperliquid vault** (`media.mcp_get_vault.get`): one hyperliquid vault (hlp by default, or any vault address): description, tvl, apr, pnl over a day, week, month and all time, the leader's share and commission, and the largest depositors. use it for hlp yield, vault performance or « should i deposit in this vault » questions.
- **Hyperliquid smart money alerts** (`media.mcp_get_alerts.get`): a feed of what hyperliquid's top traders just did, newest first: « confluence » signals (several of the ~300 best traders opened the same side of a coin within hours) and top-trader moves (open, add, reduce, close) on the biggest markets. call it once, keep the cursor, pass it back as since on the next call; once a minute is plenty.
