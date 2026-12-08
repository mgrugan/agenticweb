# Supersurf

Where and when to surf near a place: forecasts and tides for 2,435 surf spots.

Hosted MCP server `https://mcp.supersurf.app/mcp`, listed in the official MCP registry as `app.supersurf/supersurf`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search surf spots** (`places.supersurf_search_surf_spots.search`): Use this when the person names a surf spot, a town or a country and you need the spot's id. country is a two-letter code (PT) to keep to one country. Not for spots near a place: use list_surf_spots_near. Answers surf spots whose name, town, area or country match the words in any order, plurals, case or a typo: each with its id, name, town, country, kind (beach break, reef, point) and which way it faces; the closest names when nothing matches; at most 50.
