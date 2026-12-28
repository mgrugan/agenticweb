# Analogues

End-of-day US market regime, modelled dealer gamma, max pain and implied volatility. Read-only.

Hosted MCP server `https://analogues.com/app/api/mcp/public`, listed in the official MCP registry as `com.analogues/market-research`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **US market regime** (`tools.market_research_public_market_regime.get`): Latest end-of-day US market regime (Calm/Normal/Stressed/Panic), breadth, stress, oversold gauge and all 11 sector regimes from analogues.com/regime/.
- **Index dealer gamma levels** (`tools.market_research_public_index_gamma.get`): Latest end-of-day modelled dealer gamma flip, call wall, put wall, pin, net gamma and max pain for SPX, SPY, QQQ and IWM.
- **Covered stocks and ETFs** (`tools.market_research_public_covered_tickers.get`): List or search publicly covered US stocks and ETFs available via the free Analogues EOD connector.
