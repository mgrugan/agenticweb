# FilmFX Photo Filters

Find film looks and apply them on your device with a filter card, Studio, or local editing tools.

Hosted MCP server `https://filmfx.app/mcp`, listed in the official MCP registry as `app.filmfx/filmfx`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find a film filter** (`search.filmfx_list_filters.get`): Find supported looks by scene, effect or name. An empty search lists all presets and recommended strengths.
- **Try a film filter** (`search.filmfx_get_filter_recipe.get`): Prepare a filter with its recommended strength. Returns a Studio link and, in compatible hosts, a private interactive filter card. Takes no image.
