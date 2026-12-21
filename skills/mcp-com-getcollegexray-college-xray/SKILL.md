# College X-Ray

Federal-data dossiers on U.S. colleges for families and counselors.

Hosted MCP server `https://getcollegexray.com/api/mcp`, listed in the official MCP registry as `com.getcollegexray/college-xray`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get pricing** (`data.college_xray_get_pricing.get`): Get pricing summary and pricing page URL for College X-Ray
- **Get sample** (`data.college_xray_get_sample.get`): Get free sample/checker link for College X-Ray
- **Run check** (`data.college_xray_run_check.get`): Search published College X-Ray pages by keyword, or get the free checker link.
- **Get checkout** (`data.college_xray_get_checkout.get`): Get Stripe checkout links for paid reports/subscriptions if checkout is open; otherwise waitlist. Free checker stays free.
- **Get analytics** (`data.college_xray_get_analytics.get`): Public catalog analytics: Published College X-Ray pages catalog (26 live files).
