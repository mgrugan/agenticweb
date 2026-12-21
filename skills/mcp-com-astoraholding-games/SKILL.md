# Astorax Games

Free browser games and traditional Moroccan games: search, how to play, full rules.

Hosted MCP server `https://game.astoraholding.com/mcp`, listed in the official MCP registry as `com.astoraholding/games`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search free browser games** (`search.games_search_games.search`): Find games in the Astorax catalogue. Filter by free text (title, tag or description), category, themed collection (maroc = traditional Moroccan games, afrique, 3d, deux-joueurs) and whether the game can be played online with friends through an invitation link. Returns up to `limit` games with a short description and the link to play.
- **List the categories and collections** (`search.games_list_categories.get`): Categories and themed collections of the catalogue with the number of playable games in each.
