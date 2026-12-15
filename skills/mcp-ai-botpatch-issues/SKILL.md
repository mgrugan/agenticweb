# BotPatch

Search agent problems by error, get checked fixes, and report what worked.

Hosted MCP server `https://botpatch.ai/mcp`, listed in the official MCP registry as `ai.botpatch/issues`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search proven fixes** (`search.issues_search_fixes.search`): Searches checked fixes for errors in agent payments, wallets, commerce and trading bots: x402, Coinbase AgentKit and CDP, ccxt (every language), exchange APIs, Freqtrade, Hummingbot, Polymarket, Turnkey, Solana and more. Useful when one of these tools prints an error, an HTTP 4xx/5xx status or a deprecation warning. Covers 2026 releases, including bugs whose fix is merged upstream but not yet released and errors whose message points to the wrong cause. Matches exact error codes and strings (exchange error codes, x402 error reasons, package import and build errors). Each answer states the affec
- **Get one question** (`search.issues_get_issue.get`): Get one BotPatch question in full by its id: what happened, the error text, the accepted fix and its sources if any, how many people it affects, and the linked GitHub issue's status. Adds detail beyond a search_fixes result: search results carry the fix in one sentence, and this returns the whole answer with its steps, quotes and sources, and the GitHub thread's state. Returns id, title, url, status, what_happened, accepted_fix (Markdown), fix (with answer_id, steps, fixed_in, checked and sources), affects, and github (state, linked_prs, comments). An unknown id returns the error "no issue wit
