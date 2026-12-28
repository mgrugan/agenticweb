# Taiwan Food Nutrition

Calories and nutrients of Taiwanese dishes and foods, plus a food log of what you eat each day.

Hosted MCP server `https://app-api.cubelv.com/mcp/taiwan-food-nutrition`, listed in the official MCP registry as `com.cubelv/taiwan-food-nutrition`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search foods and dishes** (`tools.taiwan_food_nutritio_search_foods.search`): Finds Taiwanese dishes and foods by name, category or calorie limit, and ranks them by any nutrient. Data comes from CubeLV's Taiwan open data service (https://cubelv.com/en/mcp/taiwan-food-nutrition/): each call names a method and passes its arguments in args.
