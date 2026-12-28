# Šokující odhalení

Czech online magazine about people, health, money and public affairs.

Hosted MCP server `https://sokujiciodhaleni.cz/api/mcp`, listed in the official MCP registry as `com.darbujan/sokujiciodhaleni`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Informace o projektu** (`tools.sokujiciodhaleni_get_project_info.get`): Returns what Šokující odhalení is, who it is for, its language, data coverage and available tools.
- **Důležité odkazy** (`tools.sokujiciodhaleni_get_important_links.get`): Returns the main public pages of Šokující odhalení with absolute URLs and short descriptions.
- **Vyhledání článků** (`tools.sokujiciodhaleni_search_articles.search`): Searches published Czech articles by words and section, newest first. Fictional stories are marked with fiction: true. Returns at most 10.
