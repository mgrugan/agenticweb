# CobyPlay game search

Video game search by keyword and filters, game details and similar games, linked to cobyplay.com

Hosted MCP server `https://cobyplay.com/api/agent/mcp`, listed in the official MCP registry as `com.cobyplay/game-search`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get a CobyPlay game** (`media.game_search_get_game.get`): One CobyPlay game's details by its id (from search_games) or name: platforms, release date, genres, a short description, Steam review summary, supported languages (and whether Traditional Chinese is one), the price in the store currency for lang when CobyPlay has it, store links and the URL of its page on cobyplay.com.
- **Find similar games on CobyPlay** (`media.game_search_similar_games.get`): Games similar to one game, by its id (from search_games) or name: closest first, not including its own series. 10 by default, limit up to 20, each with the URL of its page on cobyplay.com.
