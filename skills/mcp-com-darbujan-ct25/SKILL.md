# ČT25.cz

Documented Czech cases of manipulated photos and misleading posts, with fact-check sources.

Hosted MCP server `https://ct25.cz/api/mcp`, listed in the official MCP registry as `com.darbujan/ct25`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Informace o projektu** (`tools.ct25_get_project_info.get`): Returns what ČT25.cz is, who it is for, its language, data coverage and available tools.
- **Důležité odkazy** (`tools.ct25_get_important_links.get`): Returns the main public pages of ČT25.cz with absolute URLs and short descriptions.
- **Doložené případy** (`tools.ct25_search_documented_cases.search`): Searches documented cases of manipulated photos and misleading posts. Every case links to an independent fact-check. A missing case does not mean that a claim is true.
- **Kde ověřovat** (`tools.ct25_get_fact_checking_sources.get`): Returns Czech and European fact-checking sites and other sources the website recommends for verification.
