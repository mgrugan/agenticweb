# FillCompass

What a trade really costs on perp DEXes and exchanges, from live order books. Read-only, no key.

Hosted MCP server `https://fillcompass.com/mcp`, listed in the official MCP registry as `com.fillcompass/trading-costs`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Cost of a trading volume** (`tools.trading_costs_cost_of_trading_volume.get`): What it costs to make a large trading volume (many trades in a row, such as $1M) on each perpetual-futures platform, and which of them have a points programme. For people who trade for points or airdrops; for one purchase use compare_trading_cost.
- **Funding rate arbitrage** (`tools.trading_costs_funding_arbitrage.get`): Pairs of a long on one DEX and a short on another whose funding still pays after the cost of opening and closing both, scanned every two minutes.
- **Find an asset** (`tools.trading_costs_find_asset.search`): Finds an asset by ticker or name and says how many platforms trade it.
