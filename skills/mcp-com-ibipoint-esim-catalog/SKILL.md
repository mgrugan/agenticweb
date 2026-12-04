# IbiPoint eSIM Catalog

Search prepaid travel eSIM data plans for 200+ countries with live prices and a buy link.

Hosted MCP server `https://ibipoint.com/esimshop/wp-json/ibipoint/mcp`, listed in the official MCP registry as `com.ibipoint/esim-catalog`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find eSIM plans** (`travel.esim_catalog_search_esim_plans.search`): Find ibiPoint eSIM plans for one destination or several (countries or regions, any language). Returns the best-value plans first with full facts, coverage lists and a direct link; multi-country plans that include the destination are returned too and marked covers_via. Use when a user wants mobile data abroad; use recommend_plan when they describe a whole trip.
- **Shop facts** (`travel.esim_catalog_get_shop_facts.get`): How ibiPoint works, in the shop's own words: delivery and installation, device requirements, payment methods, money-back guarantee, top-up, hotspot, support and company details. Use for any "how / when / what if" question that is not about one specific plan.
