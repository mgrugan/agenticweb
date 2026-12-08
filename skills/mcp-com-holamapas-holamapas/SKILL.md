# HolaMapas

Curated tourist maps of 290 cities: places, walking routes and itineraries with Google Maps links.

Hosted MCP server `https://holamapas.com/mcp`, listed in the official MCP registry as `com.holamapas/holamapas`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search city maps** (`tools.holamapas_search_cities.search`): Find which cities have a HolaMapas interactive map. Search by city or country name in any language, or list all cities of a country. Returns slug, number of places and routes, and the map link.
- **Places in a city** (`tools.holamapas_get_city_places.get`): Hand-picked places of a city: attractions, restaurants, specialty cafes and shopping, with description, practical tip, rating, nearest public transport, coordinates, Google Maps link and deep link to the interactive map. Can filter by category, by plan tags (free, rain_proof, night, kids, seasonal_pick) and sort by distance to a point or to another place.
- **Walking routes** (`tools.holamapas_get_walking_routes.get`): The 5 curated walking routes of a city with ordered stops, distance/duration summary, a link that draws the route on the interactive map and a Google Maps walking-directions link.
- **Plan a city itinerary** (`tools.holamapas_plan_itinerary.get`): Builds a day-by-day itinerary (1-7 days) from the curated routes of a city, adding a restaurant for lunch, a specialty cafe and extra places near each day's route, according to the traveller's interests. Every item includes Google Maps and interactive-map links.
- **Mobile data for the trip** (`tools.holamapas_get_travel_esim.get`): Link to the HOLASIM travel eSIM page for the country of a city (mobile data abroad, bought and installed online before the trip) and the HolaMapas discount code. Plans and prices are shown on that page.
