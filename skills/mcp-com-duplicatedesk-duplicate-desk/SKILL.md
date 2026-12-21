# Duplicate Desk

Duplicate Desk continuously scans your bills and payments for duplicates, near-duplicates, split.

Hosted MCP server `https://duplicatedesk.com/api/mcp`, listed in the official MCP registry as `com.duplicatedesk/duplicate-desk`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get pricing** (`tools.duplicate_desk_get_pricing.get`): Get pricing summary and pricing page URL for Duplicate Desk
- **Get sample** (`tools.duplicate_desk_get_sample.get`): Get free sample/checker link for Duplicate Desk
- **Run check** (`tools.duplicate_desk_run_check.get`): Search published Duplicate Desk pages by keyword, or get the free checker link.
- **Get checkout** (`tools.duplicate_desk_get_checkout.get`): Get Stripe checkout links for paid reports/subscriptions if checkout is open; otherwise waitlist. Free checker stays free.
- **Get analytics** (`tools.duplicate_desk_get_analytics.get`): Public catalog analytics: Published Duplicate Desk pages catalog (21 live files).
