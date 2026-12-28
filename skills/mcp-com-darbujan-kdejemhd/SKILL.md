# KdeJeMHD.cz

Nearest public transport stops in Prague and Central Bohemia and their lines.

Hosted MCP server `https://kdejemhd.cz/api/mcp`, listed in the official MCP registry as `com.darbujan/kdejemhd`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Informace o projektu** (`tools.kdejemhd_get_project_info.get`): Returns what KdeJeMHD.cz is, who it is for, its language, data coverage and available tools.
- **Důležité odkazy** (`tools.kdejemhd_get_important_links.get`): Returns the main public pages of KdeJeMHD.cz with absolute URLs and short descriptions.
- **Nejbližší zastávky** (`tools.kdejemhd_find_nearest_stops.search`): Finds the nearest public transport stops in Prague and Central Bohemia for given coordinates, with serving lines. Distance is a straight line in metres. No departure times.
