# VendorScore

VendorScore is the vendor ratings network for property managers.

Hosted MCP server `https://getvendorscore.com/api/mcp`, listed in the official MCP registry as `com.getvendorscore/vendor-score`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get pricing** (`tools.vendor_score_get_pricing.get`): Get pricing summary and pricing page URL for VendorScore
- **Get sample** (`tools.vendor_score_get_sample.get`): Get free sample/checker link for VendorScore
- **Run check** (`tools.vendor_score_run_check.get`): Search published VendorScore pages by keyword, or get the free checker link.
- **Get checkout** (`tools.vendor_score_get_checkout.get`): Get Stripe checkout links for paid reports/subscriptions if checkout is open; otherwise waitlist. Free checker stays free.
- **Get analytics** (`tools.vendor_score_get_analytics.get`): Public catalog analytics: Published VendorScore pages catalog (20 live files).
