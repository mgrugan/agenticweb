# Roadsavvy road status

Live road conditions, closures, chain laws and weather warnings for passes, canyons and highways.

Hosted MCP server `https://roadsavvy.app/api/mcp`, listed in the official MCP registry as `app.roadsavvy/road-status`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Roads covered** (`travel.road_status_list_roads.get`): The roads, canyons and passes Roadsavvy can report on, with their ids and page links. Optional: a state ("UT", "California").
