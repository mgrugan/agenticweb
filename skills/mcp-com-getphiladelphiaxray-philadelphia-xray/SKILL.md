# Philadelphia X-Ray

Pre-offer L&I risk dossiers on any Philadelphia property: code violations, permits, unsafe.

Hosted MCP server `https://getphiladelphiaxray.com/api/mcp`, listed in the official MCP registry as `com.getphiladelphiaxray/philadelphia-xray`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get pricing** (`developer.philadelphia_xray_get_pricing.get`): Get pricing summary and pricing page URL for Philadelphia X-Ray
- **Get sample** (`developer.philadelphia_xray_get_sample.get`): Get free sample/checker link for Philadelphia X-Ray
- **Run check** (`developer.philadelphia_xray_run_check.get`): Search published Philadelphia X-Ray pages by keyword, or get the free checker link.
- **Get checkout** (`developer.philadelphia_xray_get_checkout.get`): Get Stripe checkout links for paid reports/subscriptions if checkout is open; otherwise waitlist. Free checker stays free.
- **Get analytics** (`developer.philadelphia_xray_get_analytics.get`): Public catalog analytics: Published Philadelphia X-Ray pages catalog (45 live files).
