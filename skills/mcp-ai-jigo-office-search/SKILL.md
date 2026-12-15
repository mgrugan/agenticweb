# JIGO Office Search

Search coworking and flex office listings in California and Washington. $1 per search.

Hosted MCP server `https://agents.jigo.ai/search/mcp`, listed in the official MCP registry as `ai.jigo/office-search`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Office search coverage (free)** (`search.office_search_get_coverage.get`): Free. Lists the markets and cities JIGO's office search covers right now (a subset of CA and WA, from current listings), the data refresh schedule and the price ($1 per search). Call this before search_office_space to pick a supported city.
