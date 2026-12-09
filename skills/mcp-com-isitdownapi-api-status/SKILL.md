# Is It Down API (60SecMonitor)

Is this vendor down? Pay-per-call status for 1,400+ SaaS/cloud vendors, up to 25 per call (x402).

Hosted MCP server `https://api.isitdownapi.com/mcp`, listed in the official MCP registry as `com.isitdownapi.api/status`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List tracked vendors (free)** (`developer.status_list_vendors.get`): Free. List or search the vendors 60SecMonitor tracks (slug, name, category), paged. Use it before paying to confirm a vendor is tracked and to get its exact slug. Read-only; one request to 60SecMonitor, no payment.
- **Prices (free)** (`developer.status_pricing.get`): Free. Return the price of every paid tool, the payment network (Base), the receiving address and the data source. No input, no network request, no payment.
