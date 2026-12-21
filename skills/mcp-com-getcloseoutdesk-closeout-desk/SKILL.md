# Closeout Desk

Closeout Desk is a self-serve closeout tracking tool for general contractors and specialty.

Hosted MCP server `https://getcloseoutdesk.com/api/mcp`, listed in the official MCP registry as `com.getcloseoutdesk/closeout-desk`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get pricing** (`tools.closeout_desk_get_pricing.get`): Get pricing summary and pricing page URL for Closeout Desk
- **Get sample** (`tools.closeout_desk_get_sample.get`): Get free sample/checker link for Closeout Desk
- **Run check** (`tools.closeout_desk_run_check.get`): Search published Closeout Desk pages by keyword, or get the free checker link.
- **Get checkout** (`tools.closeout_desk_get_checkout.get`): Get Stripe checkout links for paid reports/subscriptions if checkout is open; otherwise waitlist. Free checker stays free.
- **Get analytics** (`tools.closeout_desk_get_analytics.get`): Public catalog analytics: Published Closeout Desk pages catalog (25 live files).
