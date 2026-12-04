# JapanLanded landed-cost estimates

Yen estimates of the total cost to buy Japanese goods via proxy services and ship them abroad.

Hosted MCP server `https://japanlanded.com/mcp`, listed in the official MCP registry as `com.japanlanded/landed-cost`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List Buyee and other proxy fees** (`tools.landed_cost_list_proxies.get`): List Japan shopping proxies in the fee dataset (Buyee, ZenMarket, Neokyo, Tenso, FROM JAPAN, White Rabbit Express) with transcribed service fees and unknown charges. Use this for questions about Buyee fees, proxy commissions, or which proxies are covered. Does not compute a shipment total — call estimate_landed_cost for an item plus postage.
- **List destination countries and EMS zones** (`tools.landed_cost_list_countries.get`): List destination countries in the dataset with EMS zone assignment and lithium-acceptance flags. Use this to see whether a country is covered or how Japan Post zones are assigned.
