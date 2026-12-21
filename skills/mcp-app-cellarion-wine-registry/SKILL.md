# Cellarion Wine Registry

Public wine registry and guides: search wines, grapes, regions, appellations. No account.

Hosted MCP server `https://cellarion.app/api/mcp/public`, listed in the official MCP registry as `app.cellarion/wine-registry`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **About this Cellarion instance** (`search.wine_registry_get_source_info.get`): Returns what Cellarion is, the version this instance is running, the open-source repository, and the license. Call this when the user asks what Cellarion is, which version they are on, whether it is open source, where to find / contribute to the code — or how to support the project.
- **Search the shared wine registry** (`search.wine_registry_search_registry.search`): Searches Cellarion's shared wine database (vintage-neutral wines, community data) by name, producer, region or grape. Returns up to 10 matches. Call to identify a wine the user mentions, before recommending, or to check whether a wine exists in the registry. This searches ALL known wines — use search_bottles for what the user owns. A signed-in user's own drinks that are not wine (beer, cider, soft drinks — hidden from the shared registry) are listed first with only_in_your_cellar: true, so they can add more of them. On a self-hosted install connected to the shared registry, the registry's wine
- **List wine guides & articles** (`search.wine_registry_list_guides.get`): Cellarion's published guides and blog articles (cellar management, drink windows, storage, buying) — title, slug, language, excerpt and tags, one entry per article with its versions in other languages under translations. Call when the user wants a how-to or background reading; follow with read_guide for the full text, in the user's language when a translation has it.
