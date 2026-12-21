# Rate Ledger

Rate Ledger audits every carrier invoice against your contracted rate card and flags.

Hosted MCP server `https://getrateledger.com/api/mcp`, listed in the official MCP registry as `com.getrateledger/rate-ledger`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get pricing** (`tools.rate_ledger_get_pricing.get`): Get pricing summary and pricing page URL for Rate Ledger
- **Get sample** (`tools.rate_ledger_get_sample.get`): Get free sample/checker link for Rate Ledger
- **Run check** (`tools.rate_ledger_run_check.get`): Search published Rate Ledger pages by keyword, or get the free checker link.
- **Get checkout** (`tools.rate_ledger_get_checkout.get`): Get Stripe checkout links for paid reports/subscriptions if checkout is open; otherwise waitlist. Free checker stays free.
- **Get analytics** (`tools.rate_ledger_get_analytics.get`): Public catalog analytics: Published Rate Ledger pages catalog (17 live files).
