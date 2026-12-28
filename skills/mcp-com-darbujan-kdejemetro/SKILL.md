# KdeJeMetro.cz

Nearest Prague metro entrances, step-free access and Prague ticket prices.

Hosted MCP server `https://kdejemetro.cz/api/mcp`, listed in the official MCP registry as `com.darbujan/kdejemetro`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Informace o projektu** (`tools.kdejemetro_get_project_info.get`): Returns what KdeJeMetro.cz is, who it is for, its language, data coverage and available tools.
- **Důležité odkazy** (`tools.kdejemetro_get_important_links.get`): Returns the main public pages of KdeJeMetro.cz with absolute URLs and short descriptions.
- **Nejbližší vstupy do metra** (`tools.kdejemetro_find_nearest_metro_entrances.search`): Finds the nearest Prague metro entrances, one per station, for given coordinates. Distance is a straight line in metres. Only covers Prague.
- **Ceny jízdenek v Praze** (`tools.kdejemetro_get_prague_ticket_prices.get`): Returns full-fare Prague ticket prices in CZK for the app, paper and SMS tickets, with SMS codes, sources and the date of the last check.
