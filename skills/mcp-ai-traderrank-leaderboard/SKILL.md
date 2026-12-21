# TraderRank

Daily risk-adjusted rankings of Hyperliquid perp traders, plus live positions for any wallet.

Hosted MCP server `https://traderrank.ai/mcp`, listed in the official MCP registry as `ai.traderrank/leaderboard`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Top Hyperliquid traders** (`tools.leaderboard_get_hyperliquid_leaderboard.get`): Ranked list of the best Hyperliquid perpetual futures traders from TraderRank, updated daily. Default ranking is a risk-adjusted score (return, drawdown, consistency); can also sort by realized PnL or ROI. Use for questions like 'who is the most profitable trader on Hyperliquid', 'top Hyperliquid whales this week'.
