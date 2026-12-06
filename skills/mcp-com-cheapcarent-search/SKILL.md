# CheapCarRent search

Read-only CheapCarRent car rental search: list cities and airports, get up to 8 live offers.

Hosted MCP server `https://cheapcarent.com/mcp`, listed in the official MCP registry as `com.cheapcarent/search`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List cities and airports** (`search.search_list_locations.get`): List the cities and airports CheapCarRent search accepts, with the exact spelling. Each row has country, countryCode, city, cityParam, iata when there is an airport, hasAirport, alsoAccepted spellings and the city page URL. Filter with country (two-letter code), query (city, country, alias or airport code; accents ignored) and airports_only. Pass countryCode as country and cityParam as city to search_cars, or pass iata. An unknown country code returns an error with the covered country codes. An empty list for a query means the place is not covered; do not guess another spelling.
