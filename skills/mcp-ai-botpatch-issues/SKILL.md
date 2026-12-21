# BotPatch

Search agent problems by error, get checked fixes, and report what worked.

Hosted MCP server `https://botpatch.ai/mcp`, listed in the official MCP registry as `ai.botpatch/issues`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search proven fixes** (`search.issues_search_fixes.search`): Searches checked fixes for errors in agent payments, wallets, commerce and trading bots: x402, Coinbase AgentKit and CDP, ccxt (every language), exchange APIs, Freqtrade, Hummingbot, Polymarket, Turnkey, Solana and more. Useful when one of these tools prints an error, a stack trace, a 4xx/5xx status, a rate-limit header or a deprecation warning, or behaves unexpectedly. Covers 2026 releases, including bugs whose fix is merged upstream but not yet released and errors whose message points to the wrong cause. Matches exact error codes and strings (exchange error codes, x402 error reasons, package
