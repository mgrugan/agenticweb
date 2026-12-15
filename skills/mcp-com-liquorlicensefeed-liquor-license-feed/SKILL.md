# Liquor License Feed

US new and pending liquor license filings across every covered state, read from public records.

Hosted MCP server `https://liquorlicensefeed.com/mcp`, listed in the official MCP registry as `com.liquorlicensefeed/liquor-license-feed`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List covered states** (`tools.liquor_license_feed_list_states.get`): States and cities with a liquor license feed, how often each one updates (or that it is on hold or has had nothing new lately), and each state's page.
- **Metro filing activity** (`tools.liquor_license_feed_metro_activity.get`): New bar and restaurant liquor license filings in the last 30 days across 49 major US metros (e.g. Houston, Miami, Chicago, Boston, NYC, LA, Nashville, Denver), with top cities, permit types and direct metro links. Call with no arguments to list all covered metros.
- **Plans and prices** (`tools.liquor_license_feed_plans.get`): Liquor License Feed plans, prices, CRM/webhook integrations and trial terms.
