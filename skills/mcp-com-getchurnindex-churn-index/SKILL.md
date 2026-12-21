# Churn Index

Churn Index is the definitive SaaS churn and retention benchmark.

Hosted MCP server `https://getchurnindex.com/api/mcp`, listed in the official MCP registry as `com.getchurnindex/churn-index`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get pricing** (`search.churn_index_get_pricing.get`): Get pricing summary and pricing page URL for Churn Index
- **Get sample** (`search.churn_index_get_sample.get`): Get free sample/checker link for Churn Index
- **Run check** (`search.churn_index_run_check.get`): Search published Churn Index pages by keyword, or get the free checker link.
- **Get checkout** (`search.churn_index_get_checkout.get`): Get Stripe checkout links for paid reports/subscriptions if checkout is open; otherwise waitlist. Free checker stays free.
- **Get analytics** (`search.churn_index_get_analytics.get`): Public catalog analytics: Published Churn Index pages catalog (29 live files).
