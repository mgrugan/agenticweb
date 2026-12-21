# Rent Reset

Rent Reset turns an address and unit type into a suggested rent range backed by comparable.

Hosted MCP server `https://getrentreset.com/api/mcp`, listed in the official MCP registry as `com.getrentreset/rent-reset`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get pricing** (`places.rent_reset_get_pricing.get`): Get pricing summary and pricing page URL for Rent Reset
- **Get sample** (`places.rent_reset_get_sample.get`): Get free sample/checker link for Rent Reset
- **Run check** (`places.rent_reset_run_check.get`): Search published Rent Reset pages by keyword, or get the free checker link.
- **Get checkout** (`places.rent_reset_get_checkout.get`): Get Stripe checkout links for paid reports/subscriptions if checkout is open; otherwise waitlist. Free checker stays free.
- **Get analytics** (`places.rent_reset_get_analytics.get`): Public catalog analytics: Published Rent Reset pages catalog (20 live files).
