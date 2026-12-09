# Bestshopping Cashback — IT, DE, FR

Search eligible retail merchants and prepare cashback links for adult account holders in IT, DE, FR.

Hosted MCP server `https://bestshopping.ai/mcp`, listed in the official MCP registry as `com.bestshopping.it/cashback`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **list_markets** (`search.cashback_list_markets.get`): List supported Bestshopping account markets and the country selection rule.
- **search_merchants** (`search.cashback_search_merchants.search`): Search eligible retail merchants in the selected Bestshopping account market by name, domain or ID. Results exclude adult shops, restricted categories, digital vouchers, top-ups and services. Reads Bestshopping catalog data only; does not browse merchant websites or activate tracking. Cashback is reserved for eligible account holders aged 18 or over.
