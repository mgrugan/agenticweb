# Hong Kong Food

Restaurants, cafes and souvenirs in Hong Kong, ordered by how many published lists include them.

Hosted MCP server `https://app-api.cubelv.com/mcp/hong-kong-food`, listed in the official MCP registry as `com.cubelv/hong-kong-food`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find restaurants** (`tools.hong_kong_food_find_restaurants.search`): Finds restaurants and street food in Hong Kong by city, neighborhood, station, distance from a point, keyword, kind of food, price, closing time, occasion and awards, most recommended first, with the guides that rank them. Data comes from CubeLV's Hong Kong food data service (https://cubelv.com/en/mcp/hong-kong-food/): each call names a method and passes its arguments in args.
- **Find cafes and dessert shops** (`tools.hong_kong_food_find_cafes.search`): Finds cafes, bakeries and dessert shops in Hong Kong by city, neighborhood, station, distance from a point, keyword, what they serve, price, closing time and occasion, most recommended first, with the guides that rank them. Data comes from CubeLV's Hong Kong food data service (https://cubelv.com/en/mcp/hong-kong-food/): each call names a method and passes its arguments in args.
- **Find souvenirs** (`tools.hong_kong_food_find_souvenirs.search`): Finds souvenirs and food gifts in Hong Kong by city, keyword, brand, kind, price, shelf life, storage and the airports or stations that sell them, most recommended first, with the guides that rank them. Data comes from CubeLV's Hong Kong food data service (https://cubelv.com/en/mcp/hong-kong-food/): each call names a method and passes its arguments in args.
