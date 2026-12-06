# Taiwan Restaurants

Restaurants in Taiwan by area, cuisine, price and occasion, with phones, websites and hours.

Hosted MCP server `https://app-api.cubelv.com/mcp/taiwan-restaurants`, listed in the official MCP registry as `com.cubelv/taiwan-restaurants`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find restaurants** (`shopping.taiwan_restaurants_find_restaurants.search`): Finds restaurants in Taiwan by area, distance from a point, keyword, cuisine, price per person, occasion and online reservation, and lists the categories with how many restaurants each has. Data comes from CubeLV's Taiwan open data service (https://cubelv.com/en/mcp/taiwan-restaurants/): each call names a method and passes its arguments in args. Methods: - restaurants (Find restaurants in Taiwan): Restaurants in Taiwan by area, distance from a point, keyword, cuisine, price per person, occasion, and whether they take online reservations. Each restaurant has its name, categories, address, phone
