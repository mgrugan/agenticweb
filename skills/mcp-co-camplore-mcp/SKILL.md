# Camplore

US and Canadian campgrounds and RV parks that fit a trip, as cards and a map, every fact sourced.

Hosted MCP server `https://camplore.co/mcp`, listed in the official MCP registry as `co.camplore/mcp`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find a place or page by name** (`travel.mcp_find_places.search`): Search Camplore's pages by name: places to stay (campgrounds, RV parks, glamping and cabin resorts), travel areas, lakes, landmarks people stay near, and states or provinces. Give part of a name, a town, or a state. Results are the closest names first, never a ranking of places. Camplore does not hold every place, so no result does not mean a place does not exist.
- **Places to stay nearest a point** (`travel.mcp_places_near.get`): The places to stay on Camplore nearest a point, nearest first by straight-line distance (not driving distance), within about 200 miles. Never a ranking of places.
- **The needs Camplore can check** (`travel.mcp_needs_vocabulary.get`): The need words stays_near and compare_places accept (for example pets.allowed or hookups.full), each with its label and its broader need. A need includes its narrower needs.
