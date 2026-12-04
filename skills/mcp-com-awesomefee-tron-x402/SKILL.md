# AwesomeFee: TRON energy, sending and node for AI agents

TRON energy, USDT sending without TRX, node RPC and events for agents; pay per call via x402.

Hosted MCP server `https://api.awesomefee.com/mcp`, listed in the official MCP registry as `com.awesomefee/tron-x402`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **AwesomeFee: find TRON products for agents (energy, sending, node, events)** (`tools.tron_x402_search.search`): AwesomeFee — TRON resources for AI agents. Free. Finds what you need on TRON — e.g. "send USDT without TRX", "buy energy", "TRON RPC node", "events webhook" (English or Russian) — and returns catalogue entries: id, title, description, method, url, parameters (JSON Schema of the body), price, payment (free | x402 | pass), a curl example and what comes back. No q = the whole catalogue. Then call the returned URL yourself with an x402 v2 HTTP client (@x402/fetch, @x402/axios, Python x402): the first call answers 402 with the terms, your client pays in USDC on Base from YOUR wallet and repeats, yo
