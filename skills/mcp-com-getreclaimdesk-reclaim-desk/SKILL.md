# Reclaim Desk

Free instant FBA audit for Amazon sellers.

Hosted MCP server `https://getreclaimdesk.com/api/mcp`, listed in the official MCP registry as `com.getreclaimdesk/reclaim-desk`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get pricing** (`tools.reclaim_desk_get_pricing.get`): Get pricing summary and pricing page URL for Reclaim Desk
- **Get sample** (`tools.reclaim_desk_get_sample.get`): Get free sample/checker link for Reclaim Desk
- **Run check** (`tools.reclaim_desk_run_check.get`): Search published Reclaim Desk pages by keyword, or get the free checker link.
- **Get checkout** (`tools.reclaim_desk_get_checkout.get`): Get Stripe checkout links for paid reports/subscriptions if checkout is open; otherwise waitlist. Free checker stays free.
- **Get analytics** (`tools.reclaim_desk_get_analytics.get`): Public catalog analytics: Published Reclaim Desk pages catalog (26 live files).
