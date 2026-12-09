# IndiaRestros

5 lakh+ Indian restaurants: menus with prices, timings, phones and dish search. Free, no API key.

Hosted MCP server `https://indiarestros.com/mcp`, listed in the official MCP registry as `com.indiarestros/mcp`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search restaurants in India** (`search.mcp_search_restaurants.search`): Find restaurants, cafes, dhabas, bakeries, bars, sweet shops and delivery kitchens anywhere in India by words and place. Each result has id, name, url, kind, cuisines, address, phone, open_now (IST), timings, cost for two, price_band (1 budget, 2 mid-range, 3 upscale, 4 fine dining), menu_items (null = no menu on file), rating_external (the other-platform rating with the most ratings; ratings_external lists all, weigh by count), photo and distance for near-me searches. An empty result with warning unknown_city / unknown_locality / unknown_cuisine means the slug is wrong, not that there are no 
- **Search dishes across menus** (`search.mcp_search_dishes.search`): Find specific dishes on restaurant menus across India: item name, price in INR, veg/non-veg, menu section, and the restaurant (name, area, url). E.g. q "paneer tikka" city "bengaluru" max_price 300 veg true, or "masala dosa in indiranagar". Covers restaurants whose menus we hold (growing daily); if nothing is found, fall back to search_restaurants with the dish words.
- **List states, cities or areas** (`search.mcp_list_places.get`): Look up places and their slugs, with restaurant counts. q = a name to find ("mumbai", "koramangala", old names like "bangalore" or "gurgaon" work), best match first. Without q: the biggest places of a type (default city), type=city with parent=state:<slug>, type=locality with parent=city:<slug>.
- **About the dataset** (`search.mcp_about_dataset.get`): Counts, sources, top cities, how ranking works and how to read confidence.
