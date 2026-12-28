# batesgap.com

Bates production audit for solo and small litigation firms: send production load files or PDFs.

Hosted MCP server `https://batesgap.com/api/mcp`, listed in the official MCP registry as `com.batesgap/batesgap`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get pricing** (`tools.batesgap_get_pricing.get`): Get pricing summary and pricing page URL for Bates Gap
- **Get sample** (`tools.batesgap_get_sample.get`): Get free sample/checker link for Bates Gap
- **Run check** (`tools.batesgap_run_check.get`): Search published Bates Gap pages by keyword, or get the free checker link.
- **Get checkout** (`tools.batesgap_get_checkout.get`): Get Stripe checkout links for paid reports/subscriptions if checkout is open; otherwise waitlist. Free checker stays free.
- **Get analytics** (`tools.batesgap_get_analytics.get`): Public catalog analytics: Published Bates Gap pages catalog (17 live files).
