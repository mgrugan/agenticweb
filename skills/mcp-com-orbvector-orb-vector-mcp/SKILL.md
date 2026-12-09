# Orb Vector

Great Circle flight routes, solar window seats, overflight, range & airport hub MCP tools.

Hosted MCP server `https://orbvector.com/mcp`, listed in the official MCP registry as `com.orbvector/orb-vector-mcp`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Global Airports** (`travel.orb_vector_mcp_search_airports.search`): Search 7,906 global airports by city name, airport name, metro code (e.g. NYC, LON, TYO), or partial IATA code to resolve valid 3-letter IATA airport codes before calling route tools.
- **List Aircraft Profiles** (`travel.orb_vector_mcp_list_aircraft_profiles.get`): List all 15 Orb Vector API aircraft performance profiles (widebodies including A350-900ULR/1000, B787-9, B777-300ER, A380-800, narrowbodies including A321XLR/B737-MAX8, Business Jet G650ER, Concorde, military & GA) with 3-segment Breguet payload-range envelopes.
