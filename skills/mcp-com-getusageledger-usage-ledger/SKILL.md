# Usage Ledger

Usage Ledger Founding Pilot turns your OpenAI and Anthropic usage exports into one CFO-readable.

Hosted MCP server `https://getusageledger.com/api/mcp`, listed in the official MCP registry as `com.getusageledger/usage-ledger`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get pricing** (`tools.usage_ledger_get_pricing.get`): Get pricing summary and pricing page URL for Usage Ledger
- **Get sample** (`tools.usage_ledger_get_sample.get`): Get free sample/checker link for Usage Ledger
- **Run check** (`tools.usage_ledger_run_check.get`): Search published Usage Ledger pages by keyword, or get the free checker link.
- **Get checkout** (`tools.usage_ledger_get_checkout.get`): Get Stripe checkout links for paid reports/subscriptions if checkout is open; otherwise waitlist. Free checker stays free.
- **Get analytics** (`tools.usage_ledger_get_analytics.get`): Public catalog analytics: Published Usage Ledger pages catalog (27 live files).
