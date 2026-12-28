# Holkomat.cz

Dresses for dance lessons, proms and balls in Czechia by size and budget.

Hosted MCP server `https://holkomat.cz/api/mcp`, listed in the official MCP registry as `com.darbujan/holkomat`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Informace o projektu** (`tools.holkomat_get_project_info.get`): Returns what Holkomat.cz is, who it is for, its language, data coverage and available tools.
- **Důležité odkazy** (`tools.holkomat_get_important_links.get`): Returns the main public pages of Holkomat.cz with absolute URLs and short descriptions.
- **Výběr šatů** (`tools.holkomat_find_dresses.search`): Finds dresses for Czech dance lessons (tanecni), venecek, prom (maturak) or ball (ples) by size, maximum price in CZK, and whether to buy or rent. Returns at most 12.
