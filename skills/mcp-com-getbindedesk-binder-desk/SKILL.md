# Binder Desk

Binder Desk is a self-serve commercial P&C insurance renewal audit.

Hosted MCP server `https://getbindedesk.com/api/mcp`, listed in the official MCP registry as `com.getbindedesk/binder-desk`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get pricing** (`tools.binder_desk_get_pricing.get`): Get pricing summary and pricing page URL for Binder Desk
- **Get sample** (`tools.binder_desk_get_sample.get`): Get free sample/checker link for Binder Desk
- **Run check** (`tools.binder_desk_run_check.get`): Search published Binder Desk pages by keyword, or get the free checker link.
- **Get checkout** (`tools.binder_desk_get_checkout.get`): Get Stripe checkout links for paid reports/subscriptions if checkout is open; otherwise waitlist. Free checker stays free.
- **Get analytics** (`tools.binder_desk_get_analytics.get`): Public catalog analytics: Published Binder Desk pages catalog (20 live files).
