# Plan Checkup

Every fall, plans may change their premiums, drug tiers, and networks.

Hosted MCP server `https://getplancheckup.com/api/mcp`, listed in the official MCP registry as `com.getplancheckup/plan-checkup`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get pricing** (`tools.plan_checkup_get_pricing.get`): Get pricing summary and pricing page URL for Plan Checkup
- **Get sample** (`tools.plan_checkup_get_sample.get`): Get free sample/checker link for Plan Checkup
- **Run check** (`tools.plan_checkup_run_check.get`): Search published Plan Checkup pages by keyword, or get the free checker link.
- **Get checkout** (`tools.plan_checkup_get_checkout.get`): Get Stripe checkout links for paid reports/subscriptions if checkout is open; otherwise waitlist. Free checker stays free.
- **Get analytics** (`tools.plan_checkup_get_analytics.get`): Public catalog analytics: Published Plan Checkup pages catalog (25 live files).
