# findbyo — BYO restaurant finder

Is a restaurant BYO, and what's the corkage? 1,329 BYO venues in 28 cities, plus BYO spots near you.

Hosted MCP server `https://api.findbyo.com/mcp`, listed in the official MCP registry as `com.findbyo/findbyo`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find BYO restaurants in an area** (`places.findbyo_find_byo_restaurants.search`): Find restaurants that let you bring your own wine/beer (BYO) near a location. Give latitude+longitude for a precise spot (e.g. a suburb or hotel), or a city name. Optional filters: cuisine, free corkage only, max corkage fee, drink type. Results are sorted nearest-first with distances. Includes each venue's corkage fee and any part-time BYO schedule.
- **List covered cities** (`places.findbyo_list_cities.get`): List the cities findbyo covers, with how many BYO restaurants are listed in each. Useful before searching, or to answer 'does findbyo work in <city>?'.
- **Search findbyo** (`places.findbyo_search.search`): Search findbyo's BYO restaurant database by restaurant name, cuisine, or city. Returns matching venues with ids for use with fetch.
