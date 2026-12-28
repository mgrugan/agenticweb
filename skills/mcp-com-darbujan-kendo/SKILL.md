# kendo.cz

Kendo clubs in the Czech Republic and a Czech glossary of kendo terms for beginners.

Hosted MCP server `https://kendo.cz/api/mcp`, listed in the official MCP registry as `com.darbujan/kendo`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Informace o projektu** (`tools.kendo_get_project_info.get`): Returns what kendo.cz is, who it is for, its language, data coverage and available tools.
- **Důležité odkazy** (`tools.kendo_get_important_links.get`): Returns the main public pages of kendo.cz with absolute URLs and short descriptions.
- **Kendó kluby v Česku** (`tools.kendo_list_kendo_clubs.get`): Lists kendo clubs in the Czech Republic with region, city and website. Optionally filters by region, city or club name.
- **Slovník kendó** (`tools.kendo_search_kendo_glossary.search`): Looks up Japanese kendo terms and returns short explanations in Czech. Returns at most 10 entries.
