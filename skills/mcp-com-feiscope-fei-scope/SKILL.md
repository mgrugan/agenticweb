# FEI Scope

FEI Scope watches the FDA record for small makers and distributors.

Hosted MCP server `https://feiscope.com/api/mcp`, listed in the official MCP registry as `com.feiscope/fei-scope`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get pricing** (`tools.fei_scope_get_pricing.get`): Get pricing summary and pricing page URL for FEI Scope
- **Get sample** (`tools.fei_scope_get_sample.get`): Get free sample/checker link for FEI Scope
- **Run check** (`tools.fei_scope_run_check.get`): Search published FEI Scope pages by keyword, or get the free checker link.
- **Get checkout** (`tools.fei_scope_get_checkout.get`): Get Stripe checkout links for paid reports/subscriptions if checkout is open; otherwise waitlist. Free checker stays free.
- **Get analytics** (`tools.fei_scope_get_analytics.get`): Public catalog analytics: Published FEI Scope pages catalog (24 live files).
