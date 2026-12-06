# HYPERneobroker.com

Live prices, perps, prediction markets and a paper trading desk over one MCP.

Hosted MCP server `https://mcp.hyperneobroker.com/mcp`, listed in the official MCP registry as `com.hyperneobroker.mcp/broker`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get perp prices** (`tools.broker_get_perp_prices.get`): Live perpetual futures from Hyperliquid and HIP-3 dexes (trade.xyz equity perps like XYZ100, EntropyIO, Kinetiq Markets, Paragon): price, 24h change, funding rate, open interest, 24h volume. Optional coin filter (e.g. BTC, ETH, XYZ100, io:NBIS, mkts:US500, para:H100). Real-time, free.
- **Get prediction markets** (`tools.broker_get_prediction_markets.get`): Live prediction markets from Polymarket, Kalshi and Hyperliquid HIP-4 outcome markets (venues: outcome, skew, trade.xyz outcomes): YES price, volume, close date. Optional topic search (e.g. 'election', 'bitcoin', 'nfl'). Kalshi results carry tracked_15m:true/false - tracked markets have 15-min history via get_prediction_history. Free public data.
- **Jobs at HYPERneobroker** (`tools.broker_get_job_menu.get`): Applying for a job at HYPERneobroker.com? Call this when the user says they want to apply, asks about jobs, roles, or the Voice Analyst position. Returns the live jobs menu (analysis lanes) and the exact application flow: pick a lane, get a fresh script (stock lane offers 10 random picks first), then read it aloud on the interview page.
