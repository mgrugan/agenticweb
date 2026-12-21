# Breach Desk

Breach Desk monitors your domains around the clock for breached credentials, phishing.

Hosted MCP server `https://getbreachdesk.com/api/mcp`, listed in the official MCP registry as `com.getbreachdesk/breach-desk`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get pricing** (`tools.breach_desk_get_pricing.get`): Get pricing summary and pricing page URL for Breach Desk
- **Get sample** (`tools.breach_desk_get_sample.get`): Get free sample/checker link for Breach Desk
- **Run check** (`tools.breach_desk_run_check.get`): Search published Breach Desk pages by keyword, or get the free checker link.
- **Get checkout** (`tools.breach_desk_get_checkout.get`): Get Stripe checkout links for paid reports/subscriptions if checkout is open; otherwise waitlist. Free checker stays free.
- **Get analytics** (`tools.breach_desk_get_analytics.get`): Public catalog analytics: Published Breach Desk pages catalog (25 live files).
