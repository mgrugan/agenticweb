# Faceabot Places nearby

Places near any address: restaurants, pharmacies, hotels and more (OpenStreetMap). Free, no key.

Hosted MCP server `https://faceabot.com/tools-mcp/places`, listed in the official MCP registry as `com.faceabot/places`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find places in a city** (`places.places_places_search.search`): Finds places of one kind in a city or area from OpenStreetMap: restaurants, cafes, bars, hotels, hostels, museums, attractions, pharmacies, hospitals, supermarkets, ATMs, parking, EV charging, parks… with address, coordinates, opening hours, website and phone when known. Use when: someone asks for "restaurants in Rome", "museums in Amsterdam", "a pharmacy in Brussels". Example: {"what":"restaurant","where":"Rome","limit":10}
- **Address or place name to coordinates** (`places.places_geocode_address.get`): Turns an address, a place name or a city into coordinates (latitude, longitude) with its full address, type and country. Worldwide, any language. Use when: you need coordinates for a map, a distance, weather or places_near. Example: {"query":"Grand-Place, Brussels"}
- **Coordinates to address** (`places.places_reverse_geocode.get`): Turns a latitude/longitude into the nearest address (street, postcode, city, country). Use when: you have GPS coordinates and need a readable address. Example: {"lat":48.8584,"lon":2.2945}
