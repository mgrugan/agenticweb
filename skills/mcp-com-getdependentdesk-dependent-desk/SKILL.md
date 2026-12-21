# Dependent Desk

Self-serve dependent eligibility audits for employers with 100 to 1,000 employees.

Hosted MCP server `https://getdependentdesk.com/api/mcp`, listed in the official MCP registry as `com.getdependentdesk/dependent-desk`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get pricing** (`tools.dependent_desk_get_pricing.get`): Get pricing summary and pricing page URL for Dependent Desk
- **Get sample** (`tools.dependent_desk_get_sample.get`): Get free sample/checker link for Dependent Desk
- **Run check** (`tools.dependent_desk_run_check.get`): Search published Dependent Desk pages by keyword, or get the free checker link.
- **Get checkout** (`tools.dependent_desk_get_checkout.get`): Get Stripe checkout links for paid reports/subscriptions if checkout is open; otherwise waitlist. Free checker stays free.
- **Get analytics** (`tools.dependent_desk_get_analytics.get`): Public catalog analytics: Published Dependent Desk pages catalog (17 live files).
