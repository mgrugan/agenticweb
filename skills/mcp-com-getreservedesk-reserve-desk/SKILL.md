# Reserve Desk

Reserve Desk is the self-serve annual reserve funding planner for HOA, condo, and co-op boards.

Hosted MCP server `https://getreservedesk.com/api/mcp`, listed in the official MCP registry as `com.getreservedesk/reserve-desk`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get pricing** (`tools.reserve_desk_get_pricing.get`): Get pricing summary and pricing page URL for Reserve Desk
- **Get sample** (`tools.reserve_desk_get_sample.get`): Get free sample/checker link for Reserve Desk
- **Run check** (`tools.reserve_desk_run_check.get`): Search published Reserve Desk pages by keyword, or get the free checker link.
- **Get checkout** (`tools.reserve_desk_get_checkout.get`): Get Stripe checkout links for paid reports/subscriptions if checkout is open; otherwise waitlist. Free checker stays free.
- **Get analytics** (`tools.reserve_desk_get_analytics.get`): Public catalog analytics: Published Reserve Desk pages catalog (25 live files).
