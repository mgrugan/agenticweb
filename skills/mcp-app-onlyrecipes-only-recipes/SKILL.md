# Only Recipes

Save, search and import recipes, manage grocery lists and plan meals in Only Recipes.

Hosted MCP server `https://onlyrecipes.app/mcp`, listed in the official MCP registry as `app.onlyrecipes/only-recipes`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search recipes** (`search.only_recipes_search_recipes.search`): Use this when the user wants ideas or recipes to cook, by dish, ingredient, cuisine, diet, time or rating, or just wants to browse. query is optional: leave it out to browse by tags and sort. Searches the public Only Recipes library and returns a grid of recipes. Searches only the public library, not the user's own recipes, and does not take links. Plain keywords need no filters; tags take Only Recipes tag slugs. Without a linked account, query matches whole words and word prefixes in the recipe name, a short description summary and tag slugs (not arbitrary substrings), results can lag new rec
- **Get search filters** (`search.only_recipes_get_filters.get`): Use this when you need valid Only Recipes tag slugs, for example to filter by cuisine, course, diet or occasion. Without arguments returns every category with its tags; with category returns only that category's tags. Not needed for plain keyword searches. Without a linked account, the full list covers the featured categories and only tags that have public recipes.
