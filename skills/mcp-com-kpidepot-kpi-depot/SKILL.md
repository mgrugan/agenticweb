# com.kpidepot/kpi-depot

Search 20,000+ corporate KPIs and 30,000+ source-attributed industry benchmarks with definitions

Hosted MCP server `https://kpidepot.com/mcp`, listed in the official MCP registry as `com.kpidepot/kpi-depot`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search KPIs** (`search.kpi_depot_search_kpis.search`): Search KPI Depot's library of 24,162 corporate KPIs by keyword, with optional corporate-function and industry filters. Returns up to 10 relevance-ranked matches, each with a one-line definition, its benchmark count, and the KPI's page URL. When no KPI matches the full query, the response also includes close_matches (nearest KPIs, with which query words each missed) and related_groups (KPI groups whose names match the query, with their top KPIs). Use this first to find the kpi_id (slug) required by get_kpi and get_benchmarks.
