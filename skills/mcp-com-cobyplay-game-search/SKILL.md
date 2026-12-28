# CobyPlay game search

Video game search by keyword and filters, game details and similar games, linked to cobyplay.com

Hosted MCP server `https://cobyplay.com/api/agent/mcp`, listed in the official MCP registry as `com.cobyplay/game-search`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get game details** (`media.game_search_get_game.get`): One game's details by its id (from search_games) or name: names in other languages, platforms, computer systems, release date, genres, ways to play, tags, a short description, Steam reviews, supported languages (and whether Traditional Chinese is one), the price in the store of country with any discount and its end, store links, trailer, questions players asked about it, articles about it, and its page URL on cobyplay.com. A field that is not known is absent. A name no game goes by is an error that lists games with similar names.
- **Find similar games** (`media.game_search_similar_games.get`): Games similar to one game, given by its id (from search_games) or name: closest first, its own series left out. 10 by default, limit up to 20, each with the same fields as a search_games result, on cobyplay.com.
- **Search articles and player questions** (`media.game_search_search_articles.search`): Search cobyplay.com's own articles (game recommendations, reviews, comparisons, guides, new releases) and the questions players asked about games, by keyword. Without q, the newest articles. Returns title, an excerpt of at most 160 characters, date, language, URL and the games concerned, not the full text. Articles are written in Traditional Chinese; other languages are translations.
- **List browser games** (`media.game_search_list_browser_games.get`): List the small games that can be played in a web browser on cobyplay.com itself, free and without installing: title, description, how to play and URL. They are not in the search_games catalogue.
