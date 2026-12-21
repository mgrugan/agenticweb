# Refund Desk

Refund Desk scans your AP invoices against a 20-state v1 exemption rules engine and flags sales.

Hosted MCP server `https://getrefunddesk.com/api/mcp`, listed in the official MCP registry as `com.getrefunddesk/refund-desk`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get pricing** (`tools.refund_desk_get_pricing.get`): Get pricing summary and pricing page URL for Refund Desk
- **Get sample** (`tools.refund_desk_get_sample.get`): Get free sample/checker link for Refund Desk
- **Run check** (`tools.refund_desk_run_check.get`): Search published Refund Desk pages by keyword, or get the free checker link.
- **Get checkout** (`tools.refund_desk_get_checkout.get`): Get Stripe checkout links for paid reports/subscriptions if checkout is open; otherwise waitlist. Free checker stays free.
- **Get analytics** (`tools.refund_desk_get_analytics.get`): Public catalog analytics: Published Refund Desk pages catalog (21 live files).
