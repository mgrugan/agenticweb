# B20 Check

Verify B20 tokens on Base: issuer powers, imposter detection, signed EIP-712 verdicts.

Hosted MCP server `https://b20check.com/mcp`, listed in the official MCP registry as `com.b20check/b20check`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **B20 Check usage** (`tools.b20check_b20_stats.get`): Report B20 Check's own live usage: how many B20 tokens are indexed and how many paid calls and unique payers it has served in the last 30 days (from the public Coinbase discovery API).
