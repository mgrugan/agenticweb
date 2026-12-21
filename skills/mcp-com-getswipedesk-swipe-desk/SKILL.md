# Swipe Desk

Swipe Desk reads your processor statements and shows exactly what you pay: effective rate,.

Hosted MCP server `https://getswipedesk.com/api/mcp`, listed in the official MCP registry as `com.getswipedesk/swipe-desk`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get pricing** (`tools.swipe_desk_get_pricing.get`): Get pricing summary and pricing page URL for Swipe Desk
- **Get sample** (`tools.swipe_desk_get_sample.get`): Get free sample/checker link for Swipe Desk
- **Run check** (`tools.swipe_desk_run_check.get`): Search published Swipe Desk pages by keyword, or get the free checker link.
- **Get checkout** (`tools.swipe_desk_get_checkout.get`): Get Stripe checkout links for paid reports/subscriptions if checkout is open; otherwise waitlist. Free checker stays free.
- **Get analytics** (`tools.swipe_desk_get_analytics.get`): Public catalog analytics: Published Swipe Desk pages catalog (24 live files).
