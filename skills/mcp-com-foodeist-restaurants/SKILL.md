# Foodeist

Restaurant guide: best restaurants by city and cuisine, nearby search, ratings, hours, menus.

Hosted MCP server `https://foodeist.com/mcp`, listed in the official MCP registry as `com.foodeist/restaurants`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Foodeist** (`places.restaurants_search.search`): Free-text search over Foodeist restaurants. Understands "<cuisine or name> in <city>" ("best tacos in Austin", "Joe's Pizza in New York") and plain restaurant names. Returns ids to pass to fetch. Prefer top_restaurants / search_restaurants when you can fill their fields.
- **Find cities** (`places.restaurants_find_cities.search`): Look up cities Foodeist covers by name. Use it to disambiguate ("Portland" → Oregon or Maine) and get the slug for other tools.
- **Top restaurants in a city** (`places.restaurants_top_restaurants.get`): Best-ranked restaurants in a city by the Foodeist ranking, optionally only one cuisine. Answers "best X in Y" questions.
- **Restaurants near a point** (`places.restaurants_restaurants_nearby.get`): Restaurants around coordinates, best first (or nearest first). Use when the user gives a location, address you can geocode, or "near me" with coordinates.
