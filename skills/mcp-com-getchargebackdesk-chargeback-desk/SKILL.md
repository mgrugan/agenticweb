# Chargeback Desk

Chargeback Desk pulls every open dispute into one deadline calendar and builds a reason-code.

Hosted MCP server `https://getchargebackdesk.com/api/mcp`, listed in the official MCP registry as `com.getchargebackdesk/chargeback-desk`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get pricing** (`developer.chargeback_desk_get_pricing.get`): Get pricing summary and pricing page URL for Chargeback Desk
- **Get sample** (`developer.chargeback_desk_get_sample.get`): Get free sample/checker link for Chargeback Desk
- **Run check** (`developer.chargeback_desk_run_check.get`): Search published Chargeback Desk pages by keyword, or get the free checker link.
- **Get checkout** (`developer.chargeback_desk_get_checkout.get`): Get Stripe checkout links for paid reports/subscriptions if checkout is open; otherwise waitlist. Free checker stays free.
- **Get analytics** (`developer.chargeback_desk_get_analytics.get`): Public catalog analytics: Published Chargeback Desk pages catalog (17 live files).
