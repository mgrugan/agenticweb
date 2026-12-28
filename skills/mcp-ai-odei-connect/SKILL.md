# ODEI

Keyless read-only DeFi, gas, rates and macro data for agents; every number has source and read time

Hosted MCP server `https://network.odei.ai/mcp`, listed in the official MCP registry as `ai.odei/connect`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Ask a money question** (`data.connect_odei_ask.get`): Start here. Call first for any crypto, DeFi or money question in plain words: best yield or APY, swap, bridge or gas cost, staking, borrow rates, perp funding, stablecoins, tokenized funds, grants, paid work. Keyless (free daily calls, then x402): ranked rows with source and read time, and the rows skipped and why (GET /api/research/v1/ask). Pass q or goal; limit keeps it short. Example arguments: {"q":"best USDC yield on Base","limit":5}.
- **Quick start and parameters** (`data.connect_odei_docs.get`): When unsure which path answers: no path gives the quick start and every path with its summary; with path, its parameters. Example arguments: {"path":"/best/yield"}.
