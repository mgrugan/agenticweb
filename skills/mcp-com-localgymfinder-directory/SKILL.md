# Local Gym Finder directory

Gyms in all 50 states and DC: search by city, type and hours; book with partner gyms.

Hosted MCP server `https://localgymfinder.com/mcp`, listed in the official MCP registry as `com.localgymfinder/directory`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search the directory** (`media.directory_search_businesses.search`): Search Local Gym Finder (213003 listings). All filters optional. place = town, city, neighbourhood or state as written ('Point Pleasant Beach', 'Austin, TX'). category = a name from list_categories. near_lat/near_lng sort by distance within radius_km.
- **List categories** (`media.directory_list_categories.get`): Every category in this directory with how many listings each has.
- **List places** (`media.directory_list_places.get`): Towns, areas, cities or states covered, with listing counts. Filter by state or by part of a name.
