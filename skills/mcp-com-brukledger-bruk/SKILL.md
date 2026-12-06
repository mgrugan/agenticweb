# Brük — verified XRP Ledger answers

Verified XRP Ledger answers with proof: payment, send, and issuer checks. Pay per call via x402.

Hosted MCP server `https://bruk-agent-api.fly.dev/mcp`, listed in the official MCP registry as `com.brukledger/bruk`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Ledger Pulse** (`tools.bruk_ledger_pulse.get`): XRP Ledger network health right now: latest validated ledger, close time, transactions and payments in it, fee levels, load, and rolling averages cross-checked against a direct ledger read. Useful before submitting XRP Ledger transactions or when reporting current network conditions. The first call each day returns the real answer without payment. After that, about $0.001 via x402 (USDC on Base, or XRP / RLUSD on the XRP Ledger). A payment watch is paid from the first call. Bad input and ledger outages are never charged.
- **List Brük services** (`tools.bruk_list_services.get`): Free. Lists every Brük service with price, inputs, and its HTTP endpoint.
- **Free sample** (`tools.bruk_get_sample.get`): Free. Returns a recent real answer from a Brük service (cached up to 5 minutes) so you can see the format before paying.
