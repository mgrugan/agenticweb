# OpenMapp

Find US BJJ gyms with weekly schedules, open mats, and visitor drop-in prices.

Hosted MCP server `https://www.openmapp.com/mcp`, listed in the official MCP registry as `com.openmapp/openmapp`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find BJJ gyms** (`search.openmapp_find_gyms.search`): Find BJJ gyms near a US city, neighborhood, or ZIP. Defaults: open to drop-ins, classes today. Returns drop-in policy, visitor fee when known, matching class times, and online booking (reservePrice, reserveUrl) when the gym takes reservations.
- **List covered cities** (`search.openmapp_list_cities.get`): US cities OpenMapp covers, with gym counts, how many welcome class drop-ins, and how many list an open mat. Use this to check coverage before find_gyms. Filter by city name or two-letter state.
- **OpenMapp map link** (`search.openmapp_map_url.get`): OpenMapp map link for a city search, optionally with a gym drawer already open.
