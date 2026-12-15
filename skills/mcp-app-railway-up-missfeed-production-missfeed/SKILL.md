# x402 API failure and payee-change feed

Confirmed x402 payment-handshake failures on ~1,000 paid APIs. Pay per call, x402 USDC on Base.

Hosted MCP server `https://missfeed-production.up.railway.app/mcp`, listed in the official MCP registry as `app.railway.up.missfeed-production/missfeed`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List watched x402 APIs** (`developer.missfeed_list_watched_apis.get`): Free. Lists every paid x402 API Missfeed watches, with its surface id, URL, last complete probe time and whether it had confirmed payment-handshake failures in the last 24 hours.
- **payTo address changes** (`developer.missfeed_get_payto_changes.get`): Watched x402 APIs that started asking to be paid at a different address than first recorded (possible hijack or migration). Free when there are none; otherwise returns the x402 payment requirements and URL. Pay in USDC on Base via x402: send the payment payload in params._meta["x402/payment"] (MCP transport) or call the returned URL with an x402 client.
