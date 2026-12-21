# Registry Desk

About 40 states require your nonprofit to register before you ask their residents for money.

Hosted MCP server `https://getregistrydesk.com/api/mcp`, listed in the official MCP registry as `com.getregistrydesk/registry-desk`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get pricing** (`data.registry_desk_get_pricing.get`): Get pricing summary and pricing page URL for Registry Desk
- **Get sample** (`data.registry_desk_get_sample.get`): Get free sample/checker link for Registry Desk
- **Run check** (`data.registry_desk_run_check.get`): Search published Registry Desk pages by keyword, or get the free checker link.
- **Get checkout** (`data.registry_desk_get_checkout.get`): Get Stripe checkout links for paid reports/subscriptions if checkout is open; otherwise waitlist. Free checker stays free.
- **Get analytics** (`data.registry_desk_get_analytics.get`): Public catalog analytics: Published Registry Desk pages catalog (26 live files).
