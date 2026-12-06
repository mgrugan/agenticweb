# ChefSums

Read-only UK kitchen costing: cost recipes, set menu prices, work out GP with VAT, build prep lists.

Hosted MCP server `https://chefsums.com/mcp`, listed in the official MCP registry as `com.chefsums/chefsums`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List starter recipes** (`tools.chefsums_list_starter_recipes.get`): List ChefSums's library of pre-costed UK starter recipes (pub, cafe, restaurant and takeaway dishes) with their base portions and ingredient cost per portion in GBP. Use the slug with get_recipe_prep_sheet. Optional 'search' filters by name (case-insensitive).
- **Get a starter menu** (`tools.chefsums_get_starter_menu.get`): Get ChefSums's ready-costed starter menu for a UK venue type. With no venue, lists the venue types (pub, cafe, restaurant, takeaway) and their dishes. With a venue, returns every dish with its menu price, ingredient cost per portion, food cost % and GP % (prices ex-VAT, plus inc 20% VAT).
