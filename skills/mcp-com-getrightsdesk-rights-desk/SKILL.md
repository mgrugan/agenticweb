# Rights Desk

Rights Desk gives every project a live lien-rights timeline: statute-sourced preliminary-notice.

Hosted MCP server `https://getrightsdesk.com/api/mcp`, listed in the official MCP registry as `com.getrightsdesk/rights-desk`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get pricing** (`tools.rights_desk_get_pricing.get`): Get pricing summary and pricing page URL for Rights Desk
- **Get sample** (`tools.rights_desk_get_sample.get`): Get free sample/checker link for Rights Desk
- **Run check** (`tools.rights_desk_run_check.get`): Search published Rights Desk pages by keyword, or get the free checker link.
- **Get checkout** (`tools.rights_desk_get_checkout.get`): Get Stripe checkout links for paid reports/subscriptions if checkout is open; otherwise waitlist. Free checker stays free.
- **Get analytics** (`tools.rights_desk_get_analytics.get`): Public catalog analytics: Published Rights Desk pages catalog (26 live files).
