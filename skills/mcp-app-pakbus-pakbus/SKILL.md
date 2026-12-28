# PakBus

Bus and metro journeys in and between Pakistani cities, live times, fares and service changes.

Hosted MCP server `https://pakbus.app/mcp`, listed in the official MCP registry as `app.pakbus/pakbus`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List cities** (`tools.pakbus_list_cities.get`): Lists the Pakistani cities with PakBus routes, the number of routes in each and the city name in Urdu.
- **Find places** (`tools.pakbus_find_places.search`): Finds bus stops, stations and the places around them by name, in one city or in every city. Accepts common English spellings of Pakistani place names, such as Faizabad or Faiz Abad. Returns the place_id and city each other tool needs. When nothing matches in a city, it lists the stops in that city served by the most routes.
