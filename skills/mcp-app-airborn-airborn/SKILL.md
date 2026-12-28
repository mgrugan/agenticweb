# Airborn

Takeoff and landing distances for light aircraft, from handbook tables and current weather.

Hosted MCP server `https://api.airborn.app/mcp`, listed in the official MCP registry as `app.airborn/airborn`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search airports** (`travel.airborn_search_airports.search`): Find airports by code, name or city, best match first.
- **List aircraft** (`travel.airborn_list_aircraft.get`): List the aircraft that performance can be worked out for, with their weight limits. An aircraft that is not listed can't be calculated. Don't use a similar one instead.
