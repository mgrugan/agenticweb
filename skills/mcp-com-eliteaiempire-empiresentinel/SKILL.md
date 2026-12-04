# Empire Sentinel

Uptime and monitoring service: read plans and capabilities.

Hosted MCP server `https://status.eliteaiempire.com/mcp`, listed in the official MCP registry as `com.eliteaiempire/empiresentinel`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **get_company_info** (`tools.empiresentinel_get_company_info.get`): Who runs Empire Sentinel and how to reach them.
- **list_pricing** (`tools.empiresentinel_list_pricing.get`): Live plans and prices (same data as the pricing page).
- **get_checkout_link** (`tools.empiresentinel_get_checkout_link.get`): Create a Stripe Checkout link for a plan. The session is left unpaid until a person pays.
- **search_site** (`tools.empiresentinel_search_site.search`): Keyword search over the public pages.
