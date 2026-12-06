# Chop it: meal planning, recipes, pantry and shopping

Weekly meal planning, recipes and pantry-aware shopping. Browse and draft without an account.

Hosted MCP server `https://chopit.app/mcp`, listed in the official MCP registry as `app.chopit/chopit`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Open Chop it** (`tools.chopit_open_chopit.get`): Opens a Chop it screen when someone asks to see the app or a widget. view selects the screen; recipeId opens a recipe. Shows the requested screen in chat or continues the task conversationally, with no account changes or draft creation. Available anonymously; private screens need sign-in. For a requested visual picker in Work, use view shopping with shoppingQuestion. Skip questions already answered. For an explicit list review, open its exact review. First obtain the list’s handoffUrl with shop_week or open_shop_handoff, then pass shoppingReviewToken with view shopping, shoppingCountry and sho
- **Search Chop it recipes** (`tools.chopit_search_recipes.search`): Searches catalogue titles/query text with protein, cuisine, dietary and time filters; returns recipe cards, not method steps. Structured filters are hard constraints; dinner intent excludes sides. Ingredients mentioned in query are not an exact ingredient-set filter: verify matches with get_recipe. limit is at most 20; nextOffset/hasMore paginate total matches. Guests search the guest collection including all ten seasonal Chef IQ weeks; linked accounts search the full catalogue. Read-only; changes no draft.
