# Mark Desk

Mark Desk is a trademark watch service built for small IP firms.

Hosted MCP server `https://getmarkdesk.com/api/mcp`, listed in the official MCP registry as `com.getmarkdesk/mark-desk`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get pricing** (`tools.mark_desk_get_pricing.get`): Get pricing summary and pricing page URL for Mark Desk
- **Get sample** (`tools.mark_desk_get_sample.get`): Get free sample/checker link for Mark Desk
- **Run check** (`tools.mark_desk_run_check.get`): Search published Mark Desk pages by keyword, or get the free checker link.
- **Get checkout** (`tools.mark_desk_get_checkout.get`): Get Stripe checkout links for paid reports/subscriptions if checkout is open; otherwise waitlist. Free checker stays free.
- **Get analytics** (`tools.mark_desk_get_analytics.get`): Public catalog analytics: Published Mark Desk pages catalog (27 live files).
