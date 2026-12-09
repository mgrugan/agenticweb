# NutraPlanner Recipe Analyzer

Recipe nutrition and food lookups from Health Canada's Canadian Nutrient File 2026, by NutraPlanner.

Hosted MCP server `https://nutraplanner.com/api/public/v1/cnf/mcp`, listed in the official MCP registry as `com.nutraplanner/recipe-analyzer`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Canadian Nutrient File foods** (`tools.recipe_analyzer_search_cnf_foods.search`): Search Health Canada's Canadian Nutrient File 2026 (and the 2015 foods it withdrew) by English or French name or alternate name. Returns CNF food codes to use with get_cnf_food, compare_cnf_editions and compute_cnf_recipe. Every query word must start a word of the food's names; use generic food words ("yogurt plain 2%", "pois chiches").
- **Analyze a recipe's nutrition from its ingredient list** (`tools.recipe_analyzer_analyze_recipe_text.get`): Nutrients per serving for a recipe pasted as plain ingredient lines ("2 cups flour", "1 tbsp butter"), in English or French, from Health Canada's Canadian Nutrient File 2026, with how many lines were counted, left out or not matched (by line number). Totals only: it does not say which food each line matched. To choose each line's food yourself, use search_cnf_foods with compute_cnf_recipe. At most 40 lines of 200 characters. Estimates from reference values; not a lab analysis and not medical advice.
