# Cypher eSIM

Buy no-KYC travel eSIMs and eSIMs with a real phone number in 180+ countries, paid in crypto.

Hosted MCP server `https://cypheresim.com/mcp`, listed in the official MCP registry as `com.cypheresim/esim`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search destinations** (`travel.esim_search_destinations.search`): Find a country, region or "world" destination by name or ISO code. Returns destination codes for list_plans (country: ISO2 like "JP"; region: like "R-EUROPE"; world: "WORLD"), starting prices in USD, and how many data and phone-number plans exist. An empty query lists all destinations.
- **List payment coins** (`travel.esim_list_payment_coins.get`): Coins and networks accepted for payment. Pass coin and network to create_order. Sending on a different network loses the funds.
