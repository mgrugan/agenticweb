# HowToFish.cz

Czech encyclopedia of the game How to Fish and a list of games with fishing.

Hosted MCP server `https://howtofish.cz/api/mcp`, listed in the official MCP registry as `com.darbujan/howtofish`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Informace o projektu** (`tools.howtofish_get_project_info.get`): Returns what HowToFish.cz is, who it is for, its language, data coverage and available tools.
- **Důležité odkazy** (`tools.howtofish_get_important_links.get`): Returns the main public pages of HowToFish.cz with absolute URLs and short descriptions.
- **Encyklopedie How to Fish** (`tools.howtofish_search_how_to_fish.search`): Searches the Czech encyclopedia of the game How to Fish: fish, bosses, items, locations and guides. Search by English in-game name or Czech name. Returns at most 6 entries with details.
- **Hry s rybařením** (`tools.howtofish_search_fishing_games.search`): Lists video games where you can fish, filtered by name, platform or how important fishing is in the game. Returns at most 20.
