# Bzzsim travel eSIMs

Search and buy travel data eSIMs for 190+ countries. User pays via link; QR/LPA returned.

Hosted MCP server `https://bzzsim.com/mcp`, listed in the official MCP registry as `com.bzzsim/esim`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **list_destinations** (`travel.esim_list_destinations.get`): All countries with eSIM plans, with the lowest price (USD) and the product page URL.
- **list_regional_esims** (`travel.esim_list_regional_esims.get`): Multi-country, regional (eu=Europe, as=Asia & Oceania, am=Americas, mea=Middle East & Africa) and worldwide (world) eSIMs. Optional `country` (ISO code) keeps only packages that cover it. Use the returned product_id with search_plans for a trip across several countries.
