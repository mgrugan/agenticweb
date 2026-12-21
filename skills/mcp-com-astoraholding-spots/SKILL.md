# Spots Maroc

Cafés, lounges and shisha cafés in Morocco: search by city, amenities, opening state.

Hosted MCP server `https://spots.astoraholding.com/mcp`, listed in the official MCP registry as `com.astoraholding/spots`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search cafés, lounges and shisha cafés in Morocco** (`search.spots_search_places.search`): Find venues in the Spots guide. Filter by city, kind of place, amenities (all must be present) and whether it is open right now (Casablanca time). Returns up to `limit` venues with address, hours, amenities, rating and a link to the sheet.
- **List the cities covered** (`search.spots_list_cities.get`): Cities covered by the guide with the number of venues, and of cafés, shisha cafés, lounges, terraces and Wi-Fi places in each.
