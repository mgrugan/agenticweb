# CriptoNous

Crypto market intelligence for AI agents: sentiment, flow, Oracle readings. x402. NFA.

Hosted MCP server `https://app.criptonous.com/mcp`, listed in the official MCP registry as `com.criptonous.app/market-intelligence`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **CriptoNous catalog** (`finance.market_intelligence_temple_catalog.get`): List every CriptoNous product with what it returns, its USDC price and its status. Free, no key. Use it to choose a sku for market_reading. NFA.
- **Auditable precision score** (`finance.market_intelligence_precision_score.get`): Auditable score of past CriptoNous readings (Brier, log-loss, calibration bins) against a coin flip and the historical base rate, plus the backtest when available. No percentages are shown below 30 resolved readings. Free. NFA.
