# hoteldiscount24 Hotels

Mercan of hoteldiscount24.com: hotels worldwide by amenity, hotel facts, prices, travel knowledge.

Hosted MCP server `https://www.hoteldiscount24.com/mcp`, listed in the official MCP registry as `com.hoteldiscount24/hotels`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find a destination** (`travel.hotels_find_place.search`): Use when a city, region, island or airport name has to be turned into a place_id (needed by search_hotels, get_hotel_facts and get_price_guide): returns up to 5 matching places with place_id and country. A misspelled name returns the likely places; the match field says whether a place is exact, partial or fuzzy. If several fit, choose by country or ask the user.
