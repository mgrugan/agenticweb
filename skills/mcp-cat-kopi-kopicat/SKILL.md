# Kopicat

Hyperliquid copy trading data: top traders, wallets, markets, KOL calls, picks and bot backtests.

Hosted MCP server `https://app.kopi.cat/mcp`, listed in the official MCP registry as `cat.kopi/kopicat`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Top Hyperliquid Traders** (`data.kopicat_top_traders.get`): List top qualifying Hyperliquid traders ranked by PnL or ROI across day, week, month, or allTime windows, with direct Kopicat trader profile URLs.
- **Most Copied Traders** (`data.kopicat_most_copied.get`): Rank the most copied Hyperliquid traders, combining Kopicat active copiers and on-chain detected copiers from Hyperliquid's public trade stream.
- **Smart Money Positioning** (`data.kopicat_smart_money.get`): Show aggregated long vs short notional exposure and trader counts per coin across Hyperliquid's top 100 leaderboard traders (15-minute snapshot).
- **Hyperliquid Markets** (`data.kopicat_markets.get`): Search and list Hyperliquid markets (main perps, HIP-3 equity/commodity perps, USDC spot pairs, and HIP-4 outcome markets) with price, 24h change, volume, and funding where available.
- **Trade Calls** (`data.kopicat_calls.get`): List verifiable directional trade calls from Kopicat community users and tracked Telegram/X crypto KOLs, including entry/target/stop, resolution outcome, and per-author hit rate when >= 5 resolved calls exist.
- **Kopi Picks Baskets** (`data.kopicat_kopi_picks.get`): List active Kopi Picks walk-forward copy-trading rules and their current trader baskets with out-of-sample stats and app URLs.
