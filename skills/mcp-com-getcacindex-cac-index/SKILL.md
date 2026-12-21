# CAC Index

CAC Index is building real customer acquisition cost benchmarks by channel and industry, from.

Hosted MCP server `https://getcacindex.com/api/mcp`, listed in the official MCP registry as `com.getcacindex/cac-index`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get pricing** (`search.cac_index_get_pricing.get`): Get pricing summary and pricing page URL for CAC Index
- **Get sample** (`search.cac_index_get_sample.get`): Get free sample/checker link for CAC Index
- **Run check** (`search.cac_index_run_check.get`): Search published CAC Index pages by keyword, or get the free checker link.
- **Get checkout** (`search.cac_index_get_checkout.get`): Get Stripe checkout links for paid reports/subscriptions if checkout is open; otherwise waitlist. Free checker stays free.
- **Get analytics** (`search.cac_index_get_analytics.get`): Public catalog analytics: Published CAC Index pages catalog (27 live files).
