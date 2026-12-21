# Occupancy Ledger

Occupancy Ledger audits your occupancy charges from your side of the table.

Hosted MCP server `https://getoccupancyledger.com/api/mcp`, listed in the official MCP registry as `com.getoccupancyledger/occupancy-ledger`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get pricing** (`tools.occupancy_ledger_get_pricing.get`): Get pricing summary and pricing page URL for Occupancy Ledger
- **Get sample** (`tools.occupancy_ledger_get_sample.get`): Get free sample/checker link for Occupancy Ledger
- **Run check** (`tools.occupancy_ledger_run_check.get`): Search published Occupancy Ledger pages by keyword, or get the free checker link.
- **Get checkout** (`tools.occupancy_ledger_get_checkout.get`): Get Stripe checkout links for paid reports/subscriptions if checkout is open; otherwise waitlist. Free checker stays free.
- **Get analytics** (`tools.occupancy_ledger_get_analytics.get`): Public catalog analytics: Published Occupancy Ledger pages catalog (18 live files).
