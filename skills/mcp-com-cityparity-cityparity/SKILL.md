# cityparity — Cost-of-Living & Quality-of-Life Comparison

Cost-of-living & quality-of-life comparison: take-home pay, equivalent salary, safety-net deltas.

Hosted MCP server `https://mcp.cityparity.com/mcp`, listed in the official MCP registry as `com.cityparity/cityparity`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List supported cities by country** (`tools.cityparity_list_cities.get`): List all city slugs supported by cityparity, grouped by country. Call this first to discover valid slugs before any other tool; the optional country filter narrows to one country. Read-only, no side effects; returns a text summary plus structured JSON.
- **Rank cities by composite quality score** (`tools.cityparity_rank_cities.get`): Rank supported cities by composite quality-of-life score across five weighted dimensions (financial, healthcare, vacation, childcare, safety_net). Returns top N (default 10), with filters for country, countries, region (europe/asia/north_america/south_america/oceania), has_universal_healthcare, include_cities, and exclude_cities. Use this to shortlist across many cities; for a head-to-head between two named cities use compare_cities. The same scenario is applied to every city so scores are directly comparable (default: single person, 2BR rent, $100k USD-equivalent gross). Read-only, no side ef
