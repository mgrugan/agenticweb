# Utility Desk

Utility Desk audits your electric, gas, and water bills line by line and benchmarks your.

Hosted MCP server `https://getutilitydesk.com/api/mcp`, listed in the official MCP registry as `com.getutilitydesk/utility-desk`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get pricing** (`tools.utility_desk_get_pricing.get`): Get pricing summary and pricing page URL for Utility Desk
- **Get sample** (`tools.utility_desk_get_sample.get`): Get free sample/checker link for Utility Desk
- **Run check** (`tools.utility_desk_run_check.get`): Search published Utility Desk pages by keyword, or get the free checker link.
- **Get checkout** (`tools.utility_desk_get_checkout.get`): Get Stripe checkout links for paid reports/subscriptions if checkout is open; otherwise waitlist. Free checker stays free.
- **Get analytics** (`tools.utility_desk_get_analytics.get`): Public catalog analytics: Published Utility Desk pages catalog (18 live files).
