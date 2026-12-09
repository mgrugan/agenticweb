# Airportia Flight Tracker

Live flight status, airport departures and arrivals, delays and live aircraft positions.

Hosted MCP server `https://www.airportia.com/mcp`, listed in the official MCP registry as `com.airportia/flight-tracker`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search airports, airlines and flights** (`travel.flight_tracker_search.search`): Finds airports (by code, name or city), airlines (by name or code) and flight numbers on Airportia.com. Returns codes and links; the codes are what the other tools accept.
