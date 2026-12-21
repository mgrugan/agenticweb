# DegenGraph

pump.fun token risk, bundle checks, early buyers and smart-wallet data. Pay per call via x402.

Hosted MCP server `https://degengraph.com/mcp`, listed in the official MCP registry as `com.degengraph/degengraph`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Free sample payload** (`data.degengraph_get_sample.get`): Free sample JSON showing the shape of a DegenGraph token, early-buyer block, and meta object. Use it to see field names before a paid call. Do not use it for a live coin (use get_token or get_token_risk_score). No payment.
- **Free scanner feed** (`data.degengraph_get_new_feed.get`): Free pump.fun scanner feed. tab is new, hot, or gainers. Documented shape: 60 second delay, at most 15 rows, market fields only. signals and soon are not on this tool; use get_live_feed. No payment.
