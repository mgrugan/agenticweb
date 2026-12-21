# Bid History

Bid History is historical bid pricing intelligence for construction.

Hosted MCP server `https://bidhistorydata.com/api/mcp`, listed in the official MCP registry as `com.bidhistorydata/bid-history`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get pricing** (`tools.bid_history_get_pricing.get`): Get pricing summary and pricing page URL for Bid History
- **Get sample** (`tools.bid_history_get_sample.get`): Get free sample/checker link for Bid History
- **Run check** (`tools.bid_history_run_check.get`): Search published Bid History pages by keyword, or get the free checker link.
- **Get checkout** (`tools.bid_history_get_checkout.get`): Get Stripe checkout links for paid reports/subscriptions if checkout is open; otherwise waitlist. Free checker stays free.
- **Get analytics** (`tools.bid_history_get_analytics.get`): Public catalog analytics: Published Bid History pages catalog (27 live files).
