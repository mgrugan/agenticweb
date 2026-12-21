# Chicago X-Ray

Building-risk dossiers for Chicago brokers and investors, compiled from the City of Chicago.

Hosted MCP server `https://getchicagoxray.com/api/mcp`, listed in the official MCP registry as `com.getchicagoxray/chicago-xray`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get pricing** (`tools.chicago_xray_get_pricing.get`): Get pricing summary and pricing page URL for Chicago X-Ray
- **Get sample** (`tools.chicago_xray_get_sample.get`): Get free sample/checker link for Chicago X-Ray
- **Run check** (`tools.chicago_xray_run_check.get`): Search published Chicago X-Ray pages by keyword, or get the free checker link.
- **Get checkout** (`tools.chicago_xray_get_checkout.get`): Get Stripe checkout links for paid reports/subscriptions if checkout is open; otherwise waitlist. Free checker stays free.
- **Get analytics** (`tools.chicago_xray_get_analytics.get`): Public catalog analytics: Published Chicago X-Ray pages catalog (47 live files).
