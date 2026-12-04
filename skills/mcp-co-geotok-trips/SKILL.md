# GeoTok Trips

Plan trips: flights, hotels, transfers, sights and food spots from TikTok food videos.

Hosted MCP server `https://geotok.co/mcp`, listed in the official MCP registry as `co.geotok/trips`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search hotels** (`tools.trips_search_hotels.search`): Find hotels in a city (optionally near an area or landmark) with addresses and map coordinates, plus booking links prefilled with the dates. Does not show prices — the booking links do.
- **Things to do** (`tools.trips_find_things_to_do.search`): Top sights, museums, parks, viewpoints and other attractions in a city with coordinates, plus links to book tours and tickets.
- **Food spots from food videos** (`tools.trips_find_food_spots.search`): Restaurants, cafés and bars in a city that people saved from TikTok, Instagram and YouTube food videos on GeoTok — verified places with the dish to order. Great for 'where should I eat in X'.
- **Plan a trip** (`tools.trips_plan_trip.get`): Everything for a day-by-day itinerary in one call: hotel options, sights and food spots with coordinates, plus hotel and tour booking links.
