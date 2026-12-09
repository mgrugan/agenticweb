# CoopGames

Find co-op and multiplayer games for friends by players, platforms and crossplay.

Hosted MCP server `https://coopgames.app/mcp`, listed in the official MCP registry as `app.coopgames/coopgames`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **search_games** (`search.coopgames_search_games.search`): Use this to find games for a group when you don't have a specific game in mind ("3 friends, one on PS5 and one on Xbox"). Searches CoopGames' catalog of co-op and multiplayer games (PC, PS5, PS4, Xbox, Switch, Switch 2). All filters are optional and combine with AND. With several platforms it returns only games with crossplay between all of them. Returns up to 10 games, most popular first, with the total that match; each has its CoopGames page url, platforms, online and same-screen player counts, crossplay and price. For one known game use get_game instead. Read-only.
