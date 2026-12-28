# Korea Food

Restaurants, cafes and souvenirs in Seoul, Busan and Jeju, with awards, hours and guides.

Hosted MCP server `https://app-api.cubelv.com/mcp/korea-food`, listed in the official MCP registry as `com.cubelv/korea-food`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find restaurants** (`tools.korea_food_find_restaurants.search`): Finds restaurants and street food in Seoul, Busan and Jeju by city, neighborhood, station, distance from a point, keyword, kind of food, price, closing time, occasion and awards, best rated first, with the guides that rank them. Data comes from CubeLV's South Korea food data service (https://cubelv.com/en/mcp/korea-food/): each call names a method and passes its arguments in args.
- **Find cafes and dessert shops** (`tools.korea_food_find_cafes.search`): Finds cafes, bakeries and dessert shops in Seoul, Busan and Jeju by city, neighborhood, station, distance from a point, keyword, what they serve, price, closing time and occasion, best rated first, with the guides that rank them. Data comes from CubeLV's South Korea food data service (https://cubelv.com/en/mcp/korea-food/): each call names a method and passes its arguments in args.
- **Find souvenirs** (`tools.korea_food_find_souvenirs.search`): Finds souvenirs and food gifts in Seoul, Busan and Jeju by city, keyword, brand, kind, price, shelf life, storage and the airports or stations that sell them, most recommended first, with the guides that rank them. Data comes from CubeLV's South Korea food data service (https://cubelv.com/en/mcp/korea-food/): each call names a method and passes its arguments in args.
