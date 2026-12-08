# CriptoNous

Crypto market intelligence for AI agents: sentiment, flow, Oracle readings. x402. NFA.

Hosted MCP server `https://app.criptonous.com/mcp`, listed in the official MCP registry as `com.criptonous.app/market-intelligence`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **CriptoNous catalog** (`finance.market_intelligence_temple_catalog.get`): Devuelve el catálogo canónico del Templo Cripto Nous (SKUs, precios USDC, NFA). Público.
- **Auditable precision score** (`finance.market_intelligence_precision_score.get`): Puntaje auditable del ledger vivo (Brier, log-loss, 10 bins, Wilson, moneda 50 % y persistencia) y el backtest histórico si ya se calculó. Sin % públicos si n < 30. No es en vivo. NFA.
