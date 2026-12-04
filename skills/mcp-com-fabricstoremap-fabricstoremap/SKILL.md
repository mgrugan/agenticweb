# Fabric Store Map

Find fabric stores by location, with top-rated independent shops ranked from Google ratings.

Hosted MCP server `https://fabricstoremap.com/mcp`, listed in the official MCP registry as `com.fabricstoremap/fabricstoremap`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find fabric stores** (`shopping.fabricstoremap_find_stores.search`): Find fabric stores, quilt shops and sewing shops in the US and Canada near a place, or in a state or city, with filters for specialty, independent shops, ratings and open now. Results nearest first when a location is given, otherwise best rated first.
- **List covered states and cities** (`shopping.fabricstoremap_list_locations.get`): Store counts by state/province, or by city within one state/province. Use to check coverage or suggest nearby cities.
- **Search** (`shopping.fabricstoremap_search.search`): Free-text search, e.g. "quilt shops in Columbus, OH" or "Sew N Sweep Westminster". Returns ids to pass to fetch.
