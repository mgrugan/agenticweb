# Homecare X-Ray

Plain-English dossiers on Medicare-certified home health agencies and hospices, built from.

Hosted MCP server `https://gethomecarexray.com/api/mcp`, listed in the official MCP registry as `com.gethomecarexray/homecare-xray`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get pricing** (`tools.homecare_xray_get_pricing.get`): Get pricing summary and pricing page URL for Homecare X-Ray
- **Get sample** (`tools.homecare_xray_get_sample.get`): Get free sample/checker link for Homecare X-Ray
- **Run check** (`tools.homecare_xray_run_check.get`): Search published Homecare X-Ray pages by keyword, or get the free checker link.
- **Get checkout** (`tools.homecare_xray_get_checkout.get`): Get Stripe checkout links for paid reports/subscriptions if checkout is open; otherwise waitlist. Free checker stays free.
- **Get analytics** (`tools.homecare_xray_get_analytics.get`): Public catalog analytics: Published Homecare X-Ray pages catalog (27 live files).
