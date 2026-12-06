# GaugeDB

Steam players, reviews, regional prices and lows, deals, top and upcoming games, and history.

Hosted MCP server `https://gaugedb.com/integrations/public-games/mcp`, listed in the official MCP registry as `com.gaugedb/steam-games`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search games** (`tools.steam_games_search_games.search`): Find Steam games and DLC by title, developer, Steam app ID or store link. Best matches come first, then by current players. Returns steam: IDs for the other tools. At most 10 results.
- **Top games** (`tools.steam_games_top_games.get`): List the most-played Steam games right now by saved global player count. Up to 25 results; add a country for prices.
- **Upcoming games** (`tools.steam_games_upcoming_games.get`): List upcoming Steam games, by follower count (popular) or nearest release date (soonest). Release dates can change.
