# AI Calorie Counter by BodyPal

Count calories and macros for any meal from the BodyPal food database (USDA and product labels).

Hosted MCP server `https://bodypalapp.com/api/mcp.php`, listed in the official MCP registry as `com.bodypalapp/ai-calorie-counter`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search the food database** (`shopping.ai_calorie_counter_search_food.search`): Searches the BodyPal food database (USDA and product labels, 19 languages) and returns matching foods with calories and macros per 100 g. Use it to check a food or to pick the right entry before calculate_meal.
