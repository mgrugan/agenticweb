# Coachfed gym machine guides and recipes

How to use gym machines (setup, form, common mistakes) and recipes with macros. Free, no sign-in.

Hosted MCP server `https://coachfed.com/mcp`, listed in the official MCP registry as `com.coachfed/guides`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find a gym machine guide** (`tools.guides_find_machine_guide.search`): Search Coachfed's gym machine guides by machine name, nickname, brand model or exercise (e.g. 'hack squat', 'pec deck', 'Hammer Strength row', 'sled push'). Returns the best matches with their page URLs; call get_machine_guide for the full setup steps, form cues and common mistakes.
- **Search recipes with macros** (`tools.guides_search_recipes.search`): Search Coachfed's recipe library. Every recipe's calories and macros per serving are calculated from USDA data for its listed gram weights. Filter by words in the name or ingredients, tags (high-protein, gluten-free, vegetarian, dinner, quick, lunch, breakfast, meal-prep, make-ahead, vegan, snack, low-carb, high-fiber, no-cook, asian-inspired, mexican-inspired, freezer-friendly, mediterranean, one-pot, spicy), a calorie ceiling and a protein floor. With no query, returns the highest protein-per-calorie matches first.
- **About Coachfed** (`tools.guides_about_coachfed.get`): What Coachfed is (software for independent online fitness coaches, with an iPhone client app that scans gym machines and food), what it costs, and its links.
