# Seattle X-Ray

A plain-English building risk dossier for Seattle: a 0 to 100 score from the City of Seattle

Hosted MCP server `https://getseattlexray.com/api/mcp`, listed in the official MCP registry as `com.getseattlexray/seattle-xray`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get pricing** (`tools.seattle_xray_get_pricing.get`): Get pricing summary and pricing page URL for Seattle X-Ray
- **Get sample** (`tools.seattle_xray_get_sample.get`): Get free sample/checker link for Seattle X-Ray
- **Run check** (`tools.seattle_xray_run_check.get`): Search published Seattle X-Ray pages by keyword, or get the free checker link.
- **Get checkout** (`tools.seattle_xray_get_checkout.get`): Get Stripe checkout links for paid reports/subscriptions if checkout is open; otherwise waitlist. Free checker stays free.
- **Get analytics** (`tools.seattle_xray_get_analytics.get`): Public catalog analytics: Published Seattle X-Ray pages catalog (44 live files).
