# KolikPiv.cz

Playful Czech calculator that converts any price into beers.

Hosted MCP server `https://kolikpiv.cz/api/mcp`, listed in the official MCP registry as `com.darbujan/kolikpiv`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Informace o projektu** (`shopping.kolikpiv_get_project_info.get`): Returns what KolikPiv.cz is, who it is for, its language, data coverage and available tools.
- **Důležité odkazy** (`shopping.kolikpiv_get_important_links.get`): Returns the main public pages of KolikPiv.cz with absolute URLs and short descriptions.
- **Alkohol v nápojích** (`shopping.kolikpiv_calculate_alcohol_in_drinks.get`): Calculates grams of pure alcohol in drinks and how many standard beers (0.5 l, 5 %) they equal. It does not estimate blood alcohol and must not be used to decide about driving.
