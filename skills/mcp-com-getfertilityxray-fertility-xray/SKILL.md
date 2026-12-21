# Fertility X-Ray

Fertility X-Ray turns the federal government's clinic success-rate data into a plain-English.

Hosted MCP server `https://getfertilityxray.com/api/mcp`, listed in the official MCP registry as `com.getfertilityxray/fertility-xray`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get pricing** (`data.fertility_xray_get_pricing.get`): Get pricing summary and pricing page URL for Fertility X-Ray
- **Get sample** (`data.fertility_xray_get_sample.get`): Get free sample/checker link for Fertility X-Ray
- **Run check** (`data.fertility_xray_run_check.get`): Search published Fertility X-Ray pages by keyword, or get the free checker link.
- **Get checkout** (`data.fertility_xray_get_checkout.get`): Get Stripe checkout links for paid reports/subscriptions if checkout is open; otherwise waitlist. Free checker stays free.
- **Get analytics** (`data.fertility_xray_get_analytics.get`): Public catalog analytics: Published Fertility X-Ray pages catalog (583 live files).
