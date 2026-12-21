# Rig Desk

Rig Desk is the maintenance and cost tracker for 5 to 50 vehicle fleets.

Hosted MCP server `https://getrigdesk.com/api/mcp`, listed in the official MCP registry as `com.getrigdesk/rig-desk`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get pricing** (`tools.rig_desk_get_pricing.get`): Get pricing summary and pricing page URL for Rig Desk
- **Get sample** (`tools.rig_desk_get_sample.get`): Get free sample/checker link for Rig Desk
- **Run check** (`tools.rig_desk_run_check.get`): Search published Rig Desk pages by keyword, or get the free checker link.
- **Get checkout** (`tools.rig_desk_get_checkout.get`): Get Stripe checkout links for paid reports/subscriptions if checkout is open; otherwise waitlist. Free checker stays free.
- **Get analytics** (`tools.rig_desk_get_analytics.get`): Public catalog analytics: Published Rig Desk pages catalog (16 live files).
