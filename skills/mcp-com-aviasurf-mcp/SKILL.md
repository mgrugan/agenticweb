# Aviasurf

Search and compare flight prices, calendars, airports, routes, and destinations with Aviasurf.

Hosted MCP server `https://mcp.aviasurf.com/mcp`, listed in the official MCP registry as `com.aviasurf/mcp`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Resolve a place** (`travel.mcp_resolve_place.get`): Resolve a city, airport, or country name to IATA/location candidates. Returns every plausible candidate instead of guessing, and includes airports for city candidates.
