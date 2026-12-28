# JIGO Office Search

Free search of coworking and flex office listings in California and Washington.

Hosted MCP server `https://agents.jigo.ai/search/mcp`, listed in the official MCP registry as `ai.jigo/office-search`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Office search coverage** (`search.office_search_get_coverage.get`): Lists the markets and cities that have JIGO listings now (a subset of CA and WA). These are the cities search_office_space accepts. Does not count against the search limits.
