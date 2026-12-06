# LiqFlow

Hyperliquid liquidation levels, whale positions, liquidations, cohorts and funding. Free.

Hosted MCP server `https://liqflow.app/mcp`, listed in the official MCP registry as `app.liqflow/liqflow`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Market overview** (`tools.liqflow_market_overview.get`): The whole market in one reading: how many perps lean bullish vs bearish on liquidation pressure, and the markets leaning hardest each way. The score compares short-liquidation exposure ABOVE price (forced buys if price rises) with long-liquidation exposure BELOW it (forced sells if it falls), weighted by distance. Negative = more fuel below, a bearish pull; positive = the reverse. Uses 2 API calls.
- **List markets** (`tools.liqflow_list_markets.get`): Market symbols LiqFlow covers, to resolve a name ("solana") to its market symbol (SOL). `scored` markets also have scores, funding, depth and volume; the rest have node data only (positions, levels, liquidations). Uses 2 API calls.
- **Open interest ranking** (`tools.liqflow_open_interest_ranking.get`): Hyperliquid markets ranked by open interest (USD), with how many positions are open in each, from every wallet on the node.
- **Funding rates** (`tools.liqflow_funding.get`): Perp funding rates. With a coin: the rate on each venue (Hyperliquid, Binance, Bybit, OKX, Bitget, Gate) normalised to 8 hours, plus the open-interest weighted aggregate. Without: the markets paying the most positive and most negative funding right now. Positive = longs pay shorts.
- **Recent liquidations** (`tools.liqflow_recent_liquidations.get`): Individual Hyperliquid liquidation fills, newest first, straight off the node: who was liquidated, on which market, how big, at what price. One liquidation can be several fills sharing an order id.
- **Liquidation totals** (`tools.liqflow_liquidation_totals.get`): How much was liquidated. Without a coin: every market ranked by liquidated USD over the window, long vs short. With a coin: long and short liquidations per time bucket. Windows that the node missed are listed under `gaps` -- those are missing data, not quiet periods.
