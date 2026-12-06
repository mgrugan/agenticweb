# APREM: food guide for Armenia

Free food guide for Armenia (EN/RU/HY): foods, recipes and answers from a checked evidence base.

Hosted MCP server `https://apr.am/mcp`, listed in the official MCP registry as `am.apr/aprem`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search foods** (`tools.aprem_search_foods.search`): Find foods in APREM by name (any of English, Russian or Armenian; typos are fine). Each match gives how often to eat it, how much at a time, the one-line reason, and the apr.am page to cite.
- **Find recipes** (`tools.aprem_find_recipes.search`): Up to 10 dishes from APREM's recipe book, best match first, with time, calories a serving and the page to cite. Filter by ingredients you have, meal, diet and the most minutes it may take. With no filters it returns the book's first everyday meals.
- **List published answers** (`tools.aprem_list_answers.get`): The questions APREM has published checked answer pages for, with their apr.am addresses, grouped by topic. Pass a topic id or name to narrow it (for example "sugar" for blood sugar and diabetes).
