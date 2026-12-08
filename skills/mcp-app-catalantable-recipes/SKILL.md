# The Catalan Table — Recipes

470+ tested traditional Catalan & Spanish recipes: ingredients, steps, nutrition. EN/ES/CA.

Hosted MCP server `https://catalantable.app/mcp`, listed in the official MCP registry as `app.catalantable/recipes`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Catalan and Spanish recipes** (`tools.recipes_search.search`): Use this when the user wants Catalan, Spanish, or Mediterranean recipes or cooking ideas: dishes, desserts, breads, sauces, preserves, drinks, or techniques. Searches 470+ tested recipes by dish name, ingredient, or tag, in English, Spanish, or Catalan. Returns up to 10 results; call `fetch` with a result id for the full recipe.
- **List recipe categories** (`tools.recipes_list_categories.get`): Use this to browse the recipe categories (main dishes, soups, desserts, breads, sauces and preserves, drinks...) with recipe counts, before searching.
