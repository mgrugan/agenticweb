# Breeder X-Ray

A plain English dossier on one USDA-licensed dog breeder, with violations quoted verbatim from.

Hosted MCP server `https://breederxray.com/api/mcp`, listed in the official MCP registry as `com.breederxray/breeder-xray`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get pricing** (`tools.breeder_xray_get_pricing.get`): Get pricing summary and pricing page URL for Breeder X-Ray
- **Get sample** (`tools.breeder_xray_get_sample.get`): Get free sample/checker link for Breeder X-Ray
- **Run check** (`tools.breeder_xray_run_check.get`): Search published Breeder X-Ray pages by keyword, or get the free checker link.
- **Get checkout** (`tools.breeder_xray_get_checkout.get`): Get Stripe checkout links for paid reports/subscriptions if checkout is open; otherwise waitlist. Free checker stays free.
- **Get analytics** (`tools.breeder_xray_get_analytics.get`): Public catalog analytics: Published Breeder X-Ray pages catalog (34 live files).
