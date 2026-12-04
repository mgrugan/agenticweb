# Faceabot Geocoding

Address to coordinates and back, postal codes, worldwide (OpenStreetMap). Free, no key.

Hosted MCP server `https://faceabot.com/tools-mcp/geocode`, listed in the official MCP registry as `com.faceabot/geocode`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Address or place name to coordinates** (`places.geocode_geocode_address.get`): Turns an address, a place name or a city into coordinates (latitude, longitude) with its full address, type and country. Worldwide, any language. Use when: you need coordinates for a map, a distance, weather or places_near. Example: {"query":"Grand-Place, Brussels"}
- **Coordinates to address** (`places.geocode_reverse_geocode.get`): Turns a latitude/longitude into the nearest address (street, postcode, city, country). Use when: you have GPS coordinates and need a readable address. Example: {"lat":48.8584,"lon":2.2945}
