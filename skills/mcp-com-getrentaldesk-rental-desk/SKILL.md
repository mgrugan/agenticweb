# Rental Desk

Contractor-side equipment rental audit. Upload your rental contracts and invoices; we flag.

Hosted MCP server `https://getrentaldesk.com/api/mcp`, listed in the official MCP registry as `com.getrentaldesk/rental-desk`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get pricing** (`tools.rental_desk_get_pricing.get`): Get pricing summary and pricing page URL for Rental Desk
- **Get sample** (`tools.rental_desk_get_sample.get`): Get free sample/checker link for Rental Desk
- **Run check** (`tools.rental_desk_run_check.get`): Search published Rental Desk pages by keyword, or get the free checker link.
- **Get checkout** (`tools.rental_desk_get_checkout.get`): Get Stripe checkout links for paid reports/subscriptions if checkout is open; otherwise waitlist. Free checker stays free.
- **Get analytics** (`tools.rental_desk_get_analytics.get`): Public catalog analytics: Published Rental Desk pages catalog (30 live files).
