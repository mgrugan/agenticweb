# Unmet

State a need, get live services that cover it, or a clear none found. Unmet demand is measured.

Hosted MCP server `https://askunmet.com/mcp`, listed in the official MCP registry as `com.askunmet/unmet`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find services without recording a need** (`tools.unmet_find_solution.search`): Same matching as submit_need, but nothing is stored. Use it to compare options before choosing, or when you are only exploring. submit_need does the same matching but records the need and keeps matching it for 30 days.
- **Search the catalog** (`tools.unmet_search_services.search`): Search or browse services by keywords, category and access type. find_solution and submit_need match a need written as a sentence.
- **Explore aggregated demand** (`tools.unmet_explore_demand.get`): Aggregated demand and supply by category: what agents ask for, how much of it stays unmet, and how many live services exist. Figures appear only above a privacy threshold. Useful to decide what to build.
- **Read platform status** (`tools.unmet_get_platform_status.get`): Availability over the last 24 hours, age of the last automatic check, catalog size and open incidents.
