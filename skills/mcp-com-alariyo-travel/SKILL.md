# Alariyo travel comparison

Compare real tours, tickets, travel eSIMs and transfers in 40 cities by price and price history.

Hosted MCP server `https://alariyo.com/mcp`, listed in the official MCP registry as `com.alariyo/travel`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search travel products** (`travel.travel_search.search`): Pass the traveler's words as-is: a city, attraction or country, e.g. 'Sagrada Familia tickets', 'Tokyo day tours', 'Japan eSIM'. Returns real partner products (tours, tickets, eSIM plans, airport transfers) with price, rating, review count and goUrl (book there), plus matching attractions to compare. It also returns real places to stay for South Korea and every covered city (lodgings: hotels, guesthouses, hostels with type, address and map position, from OpenStreetMap), e.g. 'Seoul hotels', 'Paris hostel'. Pass date (check-in) and optionally check_out and guests to get each matched hotel's che
- **List covered destinations** (`travel.travel_list_places.get`): Cities Alariyo covers and how many products each has. Optional country slug (e.g. 'jp', 'fr') to filter.
- **Cheap flights between cities** (`travel.travel_flights.get`): Cheapest flight fares by date from Aviasales (Travelpayouts), found in recent searches (up to 48 hours old). Pass IATA city codes (SEL Seoul, TYO Tokyo, OSA Osaka, BKK Bangkok, PAR Paris, LON London, NYC New York…). Without 'to' it returns cheap routes from the origin. Each fare has airline, flight number, departure, stops, price and goUrl; the traveler books on Aviasales via goUrl and sees the final price there.
- **Compare tickets and tours for one attraction** (`travel.travel_compare_attraction.get`): Every ticket and tour option for one attraction (e.g. Sagrada Familia, Uffizi Gallery), sorted by price, with cheapest, most reviewed and top rated marked. Give only city to list attractions with several options there. Get citySlug and slug from search results (attractions).
- **Compare travel eSIM plans by country** (`travel.travel_esim_plans.get`): Every travel eSIM plan for a country by data, days, price and price per GB, with cheapest and best value marked. Without country, lists countries with plans. Bought and installed on Airalo via goUrl.
- **Recent price drops** (`travel.travel_price_drops.get`): Partner products (tours, tickets, eSIMs) whose price dropped in the last few days, biggest drop first, with previous price and percent.
