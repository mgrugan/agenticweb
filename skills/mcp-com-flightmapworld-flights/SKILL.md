# FlightMapWorld

Flight routes worldwide: nonstop destinations, airlines, flight times and the lowest fares.

Hosted MCP server `https://flightmapworld.com/mcp`, listed in the official MCP registry as `com.flightmapworld/flights`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search airports** (`travel.flights_search_airports.search`): Finds airports by city, airport name, country or IATA code. Returns each airport with its three-letter IATA code, city, country and a link to the airport page with every destination served from it.
