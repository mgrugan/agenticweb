# e-eSIM Catalog

Search travel eSIM data plans worldwide with live prices, plan details and a buy link.

Hosted MCP server `https://e-esim.com/wp-json/e-esim/mcp`, listed in the official MCP registry as `com.e-esim/esim-catalog`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find eSIM plans** (`travel.esim_catalog_search_esim_plans.search`): Find e-eSIM eSIM plans for one destination or several (countries or regions, any language). Returns the best-value plans first with full facts, coverage lists and a direct link; multi-country plans that include the destination are returned too and marked covers_via. Use when a user wants mobile data abroad; use recommend_plan when they describe a whole trip.
- **Shop facts** (`travel.esim_catalog_get_shop_facts.get`): How e-eSIM works, in the shop's own words: delivery and installation, device requirements, payment methods, refund policy, no top-ups, hotspot, Usage Dashboard and apps, support and company details. Use for any "how / when / what if" question that is not about one specific plan.
