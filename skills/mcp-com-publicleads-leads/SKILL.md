# PublicLeads

Search B2B business lead lists by industry and location: counts, prices, masked samples. Read-only.

Hosted MCP server `https://www.publicleads.com/mcp`, listed in the official MCP registry as `com.publicleads/leads`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List industries** (`places.leads_list_trades.get`): List every industry (trade) PublicLeads sells business lists for, with the slug to pass to search_lists, plus the countries covered (US, Canada, Australia). Call this when the user's industry may not match a name directly.
- **Request a custom list** (`places.leads_request_custom_list.get`): When no ready-made list fits (an unusual industry, a county or a radius, several industries together), return the link to request a custom list and its price. We measure the data and reply with the real count before any payment.
