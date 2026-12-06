# Wellspent: fee-only financial advisors

Find fee-only financial advisors in the US and Canada by location, specialty, and client type.

Hosted MCP server `https://api.wellspent.co/mcp`, listed in the official MCP registry as `co.wellspent/advisors`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search fee-only financial advisors** (`places.advisors_search_fee_only_advisors.search`): Use this when someone wants to find a fee-only financial advisor, financial planner, or fiduciary in the US or Canada, especially for a specific situation (e.g. equity compensation, retirement, cross-border US/Canada, physicians). Returns advisors paid only by their clients, never by commissions, ranked by fit to where the person wants an advisor and what they need. Pass country, and region (US state or Canadian province slug, e.g. "california", "ontario") when the person has said where they want an advisor, because candidates are drawn from that region. city is optional and only ranks advisor
- **Get what fee-only advisors typically charge** (`places.advisors_get_fee_benchmarks.get`): Use this when the person asks what a fee-only financial advisor costs, or whether a price they were quoted is typical. Returns the median and the middle half (25th to 75th percentile) of what fee-only firms charge for ongoing planning per year, a one-time plan, an hourly rate, and a percentage of assets, with how many firms each figure is drawn from. Pass country, and region (a US state slug) for that state's figures next to the country's; states where too few firms publish prices return the country figures only, and there are no provincial figures for Canada. Figures are starting prices that 
- **List Wellspent specialties, audiences, and regions** (`places.advisors_list_specialties_and_audienc.get`): Use this when you need valid slugs for search_fee_only_advisors, or the person asks what they can search by. Lists planning specialties, client audiences, and regions (US states and Canadian provinces that have advisors).
