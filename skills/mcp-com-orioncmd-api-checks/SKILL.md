# OrionCMD Checks

Domain threat checks, a 30-day domain watch, TLS/DNS/email-auth checks and a $2 site audit (x402).

Hosted MCP server `https://api.orioncmd.com/mcp`, listed in the official MCP registry as `com.orioncmd.api/checks`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Prices (free)** (`tools.checks_pricing.get`): Free. Return the price of every paid tool, the payment network (Base) and the receiving address, so you can budget before calling. No input, no network request, no payment.
