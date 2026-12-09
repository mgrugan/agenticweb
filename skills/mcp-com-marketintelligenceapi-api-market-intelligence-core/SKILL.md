# Market Intelligence API (core)

Compact 18-tool x402 market data server: token safety, Fed odds, DeFi yields, swap quotes, decisions

Hosted MCP server `https://api.marketintelligenceapi.com/mcp/core`, listed in the official MCP registry as `com.marketintelligenceapi.api/market-intelligence-core`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Decision sample** (`finance.market_intelligence_decision_sample.get`): FREE sample of the premium decision: the latest hourly decision (action, direction, conviction, pillar scores) of every symbol with live on-chain trading (e.g. ETHUSD, BTCUSD, NVDA, TSLA, SPY, AAPL), delayed at least an hour, with what the price did 1h/4h/24h later. Judge the decisions before buying a live one.
