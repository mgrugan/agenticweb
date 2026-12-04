# Plate Artists

Recipes, plating guides and kitchen calculators (turkey, Thanksgiving timeline). Free, read-only.

Hosted MCP server `https://plateartists.com/mcp`, listed in the official MCP registry as `com.plateartists/plate-artists`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search recipes** (`tools.plate_artists_search_recipes.search`): Search the Plate Artists recipe catalog by words in the dish name or keywords, cuisine, category, vegetarian, and total time. Returns short cards with ids and URLs; call get_recipe for the full recipe. Call list_recipe_filters for the exact cuisine and category values.
- **Get a recipe** (`tools.plate_artists_get_recipe.get`): The full recipe by id: description, times, servings, ingredients with quantities, the method step by step, plating ideas (how to plate and garnish it), food-safety notes, FAQ and the page URL.
- **Random recipe** (`tools.plate_artists_random_recipe.get`): One random full recipe, optionally limited by cuisine, category or vegetarian. For "what should I cook tonight?" questions.
- **List recipe filters** (`tools.plate_artists_list_recipe_filters.get`): The cuisines and categories in the recipe catalog, to use as exact filter values.
- **Find a plating guide** (`tools.plate_artists_find_guide.search`): Find Plate Artists guides, board guides, holiday hubs and free tools on a topic: plating technique, garnishes, sauces, plate types, knife skills, table setting, napkin folding, food photography, charcuterie boards and more. Returns titles, summaries and URLs. Without a query, lists every guide.
- **Charcuterie board calculator** (`tools.plate_artists_charcuterie_board_calculator.get`): How much cheese, cured meat, crackers, fruit, nuts and jars to buy for a charcuterie board, and what size board, for a guest count.
