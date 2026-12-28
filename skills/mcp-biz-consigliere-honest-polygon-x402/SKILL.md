# Honest Polygon: pay per check (x402)

Pay-per-call crypto backtests in USDC on Base via x402, no sign-in. Each test raises the bar.

Hosted MCP server `https://mcp.consigliere.biz/x402`, listed in the official MCP registry as `biz.consigliere/honest-polygon-x402`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Idea catalog** (`finance.honest_polygon_x402_catalog.get`): Reference for the other tools: ideas (strategy keys) with default parameters, coins and exchanges, and for your own strategy — the spec format, operations, indicators (including IBS, Supertrend, Stoch RSI, Heiken Ashi, CCI, MFI, CMF, Alligator, Parabolic SAR) and the previous-candle reference. Call it first if you don't know an idea's key or parameters. Changes nothing.
- **Glossary** (`finance.honest_polygon_x402_glossary.get`): Definitions of app and course terms, such as significance bar, benchmark or walk-forward. term filters by part of a word; without it the first 20 terms are returned. Read-only.
