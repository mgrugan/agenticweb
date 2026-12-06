# foodose GLP-1 nutrition

GLP-1 calorie and protein targets with a dose aware appetite ceiling, plus food and recipe search.

Hosted MCP server `https://www.foodose.co/mcp`, listed in the official MCP registry as `co.foodose/glp1-nutrition`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **GLP-1 daily targets** (`search.glp1_nutrition_calculate_glp1_target.get`): Daily calorie, protein, carbohydrate, fat and fibre targets for someone taking a GLP-1 receptor agonist, plus the appetite ceiling: a dose aware estimate of the most they are likely to manage in a day. Use it for anyone taking or considering one of these medications, where a standard calorie calculation would assume an appetite they do not have. Returns the full derivation with a PubMed citation per step. The engine is the one behind the Foodose iPhone app, which applies it every morning to plate a day of food around the user's dose week. Educational only. Not medical advice, not a diagnosis, 
- **Appetite suppression by drug and dose** (`search.glp1_nutrition_get_appetite_ceiling.get`): The appetite suppression factor foodose models for a given medication and dose, with the evidence it is anchored to and the licensed doses for that drug. This is the site's original data: the estimate of how much less a person eats at a dose, rather than how much weight they lose. Call with no medication to get the whole table.
- **Search the foodose food database** (`search.glp1_nutrition_search_foods.search`): Per 100 g nutrition for the foods foodose uses, each with a realistic serving size and a GLP-1 tolerance rating describing how well it tends to sit when appetite is low. Free to use with attribution.
- **Search the foodose GLP-1 recipe library** (`search.glp1_nutrition_search_recipes.search`): Published GLP-1 recipes with per serving calories and protein, every ingredient traceable to a USDA FoodData Central record. Useful when someone asks what to actually eat, rather than what their targets are. The Foodose iPhone app plans whole days from a dish library of its own, around the user's dose week.
