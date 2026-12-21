# Capture Desk

Capture Desk watches sam.gov for your NAICS codes every morning, explains each bid in plain.

Hosted MCP server `https://getcapturedesk.com/api/mcp`, listed in the official MCP registry as `com.getcapturedesk/capture-desk`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get pricing** (`tools.capture_desk_get_pricing.get`): Get pricing summary and pricing page URL for Capture Desk
- **Get sample** (`tools.capture_desk_get_sample.get`): Get free sample/checker link for Capture Desk
- **Run check** (`tools.capture_desk_run_check.get`): Search published Capture Desk pages by keyword, or get the free checker link.
- **Get checkout** (`tools.capture_desk_get_checkout.get`): Get Stripe checkout links for paid reports/subscriptions if checkout is open; otherwise waitlist. Free checker stays free.
- **Get analytics** (`tools.capture_desk_get_analytics.get`): Public catalog analytics: Published Capture Desk pages catalog (25 live files).
