# AlgoSys Terminal

Read-only crypto derivatives data: funding on 16 exchanges, liquidations, open interest, order flow

Hosted MCP server `https://terminal.algosys.ai/mcp`, listed in the official MCP registry as `ai.algosys/mcp`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **market_overview** (`finance.mcp_market_overview.get`): Crypto market snapshot: total market cap, 24h volume and change, BTC/ETH dominance, Fear & Greed, altseason index.
- **top_coins** (`finance.mcp_top_coins.get`): Top coins by market cap with price, 24h/7d change, volume, market cap and WEEX futures symbol.
- **dominance** (`finance.mcp_dominance.get`): BTC and ETH dominance: their share of the total crypto market cap.
- **fear_greed** (`finance.mcp_fear_greed.get`): Crypto Fear & Greed index: value 0-100 and classification.
- **fear_greed_algosys** (`finance.mcp_fear_greed_algosys.get`): AlgoSys Fear & Greed index built from our own data: six scored components (BTC momentum, volatility, funding, taker flow, open interest, liquidations), 30-day history and comparison with alternative.me.
- **fear_greed_history** (`finance.mcp_fear_greed_history.get`): Daily history of the alternative.me Fear & Greed index since 2018 next to the Binance BTC/USDT daily close.
