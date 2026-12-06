# com.getvaletparking/valet-parking-directory

MCP server for valet parking: 789 US operators across 31,186 cities. 7 tools. No auth.

Hosted MCP server `https://api.getvaletparking.com/mcp`, listed in the official MCP registry as `com.getvaletparking/valet-parking-directory`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List Valet Services** (`search.valet_parking_direct_valet_list_services.get`): List the 9 canonical valet service slugs with display name and category. Use this when an agent needs to validate or discover the supported service taxonomy before composing a follow-up search (e.g. valet_search_by_service_and_city). Returns the in-bundle catalog; no upstream call; no isError path.
- **Search Cities** (`search.valet_parking_direct_valet_search_cities.search`): Search the cities directory by name prefix with population-ranked results. Use this when an agent needs to resolve a partial city name into a canonical city slug plus state slug plus lat/lng before composing valet_find_operators_in_city or valet_find_operators_near. Empty array if no matches.
- **Find Nearest Operators** (`search.valet_parking_direct_valet_find_nearest_operators.search`): List nearest valet operators within a 100-mile cap of a coordinate, optionally narrowed by service. Use this when a user is in a city with no listed operators and you need the closest available fallback ranked nearest-first. Empty array if nothing within 100 miles.
- **Find Operators Near** (`search.valet_parking_direct_valet_find_operators_near.search`): Find valet operators within a given radius of a coordinate, ranked by listing tier then distance. Use this when you have a coordinate and an event-context radius (5mi single venue, 25mi metro, 50mi regional). radius_miles is required; empty array if no matches.
