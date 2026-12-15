# AwesomeFee: TRON energy, bandwidth and USDT sends for AI agents

Buy TRON energy and bandwidth, send USDT without TRX, activate addresses; x402 USDC, no signup

Hosted MCP server `https://api.awesomefee.com/mcp`, listed in the official MCP registry as `com.awesomefee/tron-x402`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **AwesomeFee: find TRON products for agents (energy, sending, node, events)** (`tools.tron_x402_search.search`): AwesomeFee — TRON resources for AI agents. Free. Finds what you need on TRON — e.g. "send USDT without TRX", "buy energy", "TRON RPC node", "events webhook" (English or Russian) — and returns catalogue entries: id, title, description, method, url, parameters (JSON Schema of the body), price, payment (free | x402 | pass), a curl example and what comes back. No q = the whole catalogue. Then call the returned URL yourself with an x402 v2 HTTP client (@x402/fetch, @x402/axios, Python x402): the first call answers 402 with the terms, your client pays in USDC on Base from YOUR wallet and repeats, yo
- **TRON energy, bandwidth, USDT sending, activation and node passes: catalogue and prices** (`tools.tron_x402_catalog.get`): Free. Everything sold here for TRON, paid in USDC on Base over x402 with no signup: TRON energy and bandwidth (the TRC20 fee of a USDT transfer), sending USDT without TRX, activating a new TRON address, TRON node (RPC) passes and address events; with prices, pass tiers and how to pay.
- **Price of TRON energy, bandwidth, activation, sending or a pass** (`tools.tron_x402_quote.get`): Free. Live price in USDC of TRON energy or bandwidth for an address, of activating an address, of sending USDT, or of a pass tier, with the full x402 terms. With address (energy, bandwidth, activate) or tier (passes) the quote is payable as is. No wallet needed.
