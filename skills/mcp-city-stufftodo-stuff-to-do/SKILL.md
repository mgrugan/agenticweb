# Stuff To Do

Ranked things to do in Montreal, Quebec City and Toronto (EN/FR): top places, nearby, day plans.

Hosted MCP server `https://stufftodo.city/mcp`, listed in the official MCP registry as `city.stufftodo/stuff-to-do`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List cities** (`tools.stuff_to_do_list_cities.get`): List the cities covered, with place counts.
- **List categories** (`tools.stuff_to_do_list_categories.get`): List all categories (ids, names in English and French, group) with the number of places in each for a city.
- **List neighbourhoods** (`tools.stuff_to_do_list_neighbourhoods.get`): List neighbourhoods in a city with how many places each has. Use the id with top_places.
- **Search places** (`tools.stuff_to_do_search_places.search`): Search places by describing what you want in natural language (semantic + keyword ranking). Optional filters narrow the results; pass near to sort the matches by distance.
- **Top places** (`tools.stuff_to_do_top_places.get`): Ranked list (highest consensus score first) for a category, tag/collection or neighbourhood — any combination.
- **Places near a point** (`tools.stuff_to_do_places_near.get`): Places closest to a latitude/longitude within a radius, optionally in one category.
