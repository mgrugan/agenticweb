# cc.ticktape/mcp

Polymarket preflight verdicts: OK/CAUTION/VETO on orders, COPY/WATCH/VETO on wallets. x402-paid.

Hosted MCP server `https://ticktape.cc/mcp`, listed in the official MCP registry as `cc.ticktape/mcp`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Check credits balance** (`tools.mcp_credits_balance.get`): Remaining credit balance for your bearer token. Free - requires Authorization: Bearer tk_<wallet>_<secret> on the MCP request; without a token it returns the credit-pack purchase terms instead.
