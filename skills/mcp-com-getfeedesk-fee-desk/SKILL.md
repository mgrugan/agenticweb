# Fee Desk

Fee Desk compares your dental fee schedule against real market benchmarks, flags the procedures.

Hosted MCP server `https://getfeedesk.com/api/mcp`, listed in the official MCP registry as `com.getfeedesk/fee-desk`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get pricing** (`tools.fee_desk_get_pricing.get`): Get pricing summary and pricing page URL for Fee Desk
- **Get sample** (`tools.fee_desk_get_sample.get`): Get free sample/checker link for Fee Desk
- **Run check** (`tools.fee_desk_run_check.get`): Search published Fee Desk pages by keyword, or get the free checker link.
- **Get checkout** (`tools.fee_desk_get_checkout.get`): Get Stripe checkout links for paid reports/subscriptions if checkout is open; otherwise waitlist. Free checker stays free.
- **Get analytics** (`tools.fee_desk_get_analytics.get`): Public catalog analytics: Published Fee Desk pages catalog (20 live files).
