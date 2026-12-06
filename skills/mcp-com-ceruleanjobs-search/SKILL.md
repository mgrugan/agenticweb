# Cerulean Jobs

Open jobs at luxury houses and brands worldwide: search them, read one in full, find roles like it.

Hosted MCP server `https://ceruleanjobs.com/api/mcp`, listed in the official MCP registry as `com.ceruleanjobs/search`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search jobs** (`search.search_search.search`): Use this when someone wants to find, browse, count or compare open roles at luxury houses and brands, the newest openings included. The listings are read from the houses' own career sites every four hours, and closed roles drop out. query takes keywords or a plain request ("senior client advisor, Bulgari, Geneva"), and may be empty to browse; brand, place, employment type, seniority, industry and department can also be set as filters, and they combine; posted_within_days keeps only recent listings. Returns one page of listings — each with an id, a short summary and the url where candidates rea
