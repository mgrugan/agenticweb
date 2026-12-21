# Brand Ledger

Brand Ledger recomputes every line of every hotel brand statement against your franchise.

Hosted MCP server `https://getbrandledger.com/api/mcp`, listed in the official MCP registry as `com.getbrandledger/brand-ledger`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get pricing** (`travel.brand_ledger_get_pricing.get`): Get pricing summary and pricing page URL for Brand Ledger
- **Get sample** (`travel.brand_ledger_get_sample.get`): Get free sample/checker link for Brand Ledger
- **Run check** (`travel.brand_ledger_run_check.get`): Search published Brand Ledger pages by keyword, or get the free checker link.
- **Get checkout** (`travel.brand_ledger_get_checkout.get`): Get Stripe checkout links for paid reports/subscriptions if checkout is open; otherwise waitlist. Free checker stays free.
- **Get analytics** (`travel.brand_ledger_get_analytics.get`): Public catalog analytics: Published Brand Ledger pages catalog (25 live files).
