# Hydrogen Studies

Search, compare and summarize 2,200+ published studies on molecular hydrogen (H2) and health.

Hosted MCP server `https://hydrogenstudies.com/mcp`, listed in the official MCP registry as `com.hydrogenstudies/research`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search studies** (`search.research_search_studies.search`): Find molecular hydrogen studies by keywords and/or filters. Returns compact study records (design, subject, sample size, delivery method, outcome, key finding, url). Sorted by relevance when a query is given, otherwise by strength of evidence.
- **Aggregate studies** (`search.research_aggregate_studies.get`): Count matching studies grouped by year, subject, design, delivery_method, outcome, country, condition or species — for trends and 'how many' questions. Unknown values are counted separately.
- **List conditions** (`search.research_list_conditions.get`): Every health condition hub with its study count, evidence grade (where reviewed) and page URL. Use the slug as the `condition` filter.
- **Database stats** (`search.research_get_database_stats.get`): Size and makeup of the database: total studies, breakdown by subject and design, year range, and field coverage.
