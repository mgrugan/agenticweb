# Waiver Desk

Waiver Desk collects lien waivers for every project without the email chase.

Hosted MCP server `https://getwaiverdesk.com/api/mcp`, listed in the official MCP registry as `com.getwaiverdesk/waiver-desk`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get pricing** (`tools.waiver_desk_get_pricing.get`): Get pricing summary and pricing page URL for Waiver Desk
- **Get sample** (`tools.waiver_desk_get_sample.get`): Get free sample/checker link for Waiver Desk
- **Run check** (`tools.waiver_desk_run_check.get`): Search published Waiver Desk pages by keyword, or get the free checker link.
- **Get checkout** (`tools.waiver_desk_get_checkout.get`): Get Stripe checkout links for paid reports/subscriptions if checkout is open; otherwise waitlist. Free checker stays free.
- **Get analytics** (`tools.waiver_desk_get_analytics.get`): Public catalog analytics: Published Waiver Desk pages catalog (21 live files).
