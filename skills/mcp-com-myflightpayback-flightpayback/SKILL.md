# FlightPayback

Free check: does an airline owe you cash for a delayed or cancelled flight in Canada?

Hosted MCP server `https://myflightpayback.com/mcp`, listed in the official MCP registry as `com.myflightpayback/flightpayback`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find an airport** (`travel.flightpayback_find_airport.search`): Search airports by city, name or IATA code. Returns up to 8 matches with their IATA codes; Canadian airports are listed first.
- **Find an airline** (`travel.flightpayback_find_airline.search`): Find an airline’s 2-character code from a flight number (e.g. "AC 857") or a name (e.g. "WestJet"). An airline missing from the list can still be checked by its code.
