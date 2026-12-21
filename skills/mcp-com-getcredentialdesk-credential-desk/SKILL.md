# Credential Desk

Credential Desk tracks every provider license, DEA registration, board certification, CAQH.

Hosted MCP server `https://getcredentialdesk.com/api/mcp`, listed in the official MCP registry as `com.getcredentialdesk/credential-desk`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get pricing** (`tools.credential_desk_get_pricing.get`): Get pricing summary and pricing page URL for Credential Desk
- **Get sample** (`tools.credential_desk_get_sample.get`): Get free sample/checker link for Credential Desk
- **Run check** (`tools.credential_desk_run_check.get`): Search published Credential Desk pages by keyword, or get the free checker link.
- **Get checkout** (`tools.credential_desk_get_checkout.get`): Get Stripe checkout links for paid reports/subscriptions if checkout is open; otherwise waitlist. Free checker stays free.
- **Get analytics** (`tools.credential_desk_get_analytics.get`): Public catalog analytics: Published Credential Desk pages catalog (43 live files).
