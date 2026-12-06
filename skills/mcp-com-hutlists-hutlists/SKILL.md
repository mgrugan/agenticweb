# Hutlists — Alpine huts

Search 5,630 mountain huts in the Alps: records, elevation, season, booking, availability.

Hosted MCP server `https://hutlists.com/mcp`, listed in the official MCP registry as `com.hutlists/hutlists`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Huts Tool** (`search.hutlists_search_huts.search`): Search Alpine mountain huts by country, region, name, access difficulty, minimum elevation or proximity to a point. Returns a page of hut summaries with slugs for get-hut.
- **List Regions Tool** (`search.hutlists_list_regions.get`): List the countries and regions in the directory with their slugs and hut counts. Call this first to find valid slugs for search-huts.
- **List Guides Tool** (`search.hutlists_list_guides.get`): List published route and region guides (e.g. Alta Via 1, Tour du Mont Blanc, Julian Alps), each with its URL and the slugs of the huts it discusses.
