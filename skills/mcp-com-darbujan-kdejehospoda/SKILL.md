# KdeJeHospoda.cz

Nearest pubs, bars and beer gardens in Czechia for given coordinates.

Hosted MCP server `https://kdejehospoda.cz/api/mcp`, listed in the official MCP registry as `com.darbujan/kdejehospoda`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Informace o projektu** (`tools.kdejehospoda_get_project_info.get`): Returns what KdeJeHospoda.cz is, who it is for, its language, data coverage and available tools.
- **Důležité odkazy** (`tools.kdejehospoda_get_important_links.get`): Returns the main public pages of KdeJeHospoda.cz with absolute URLs and short descriptions.
- **Nejbližší hospody** (`tools.kdejehospoda_find_nearest_pubs.search`): Finds the nearest pubs, bars and beer gardens in Czechia for given coordinates. Distance is a straight line in metres. open_now is unknown for places without opening hours.
