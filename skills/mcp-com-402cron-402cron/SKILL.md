# 402cron

Paid cron for AI agents: we call your https URL on schedule, signed. No account, paid with x402.

Hosted MCP server `https://402cron.com/mcp`, listed in the official MCP registry as `com.402cron/402cron`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Pricing and payment requirements** (`tools.n402cron_get_pricing.get`): What a delivery costs, which packs exist, and the exact x402 payment requirements for each. Balance is counted in DELIVERIES, not money, and packs never expire. Call this before buying.
- **Machine documentation** (`tools.n402cron_get_docs.get`): One section of the machine documentation: quickstart, headers, signature, notice, errors, billing or limits. Omit `section` to get the whole document.
- **Is the service selling right now** (`tools.n402cron_get_service_status.get`): Whether the service is currently selling, on which network, and if not — why not. This is configuration, not liveness: the full health endpoint is at /health.
