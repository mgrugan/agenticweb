# getcheapgames

Cheapest legit PC and console game keys across stores in 40 countries, plus deals and free games.

Hosted MCP server `https://mcp.getcheapgames.com`, listed in the official MCP registry as `com.getcheapgames/getcheapgames`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Suggest free-to-play games** (`tools.getcheapgames_list_free_to_play.get`): Return free-to-play games, which cost nothing to play, most reviewed on Steam first. Use it when the reader wants something free; for paid games within a budget use find_games, and for discounts list_deals. `genre` (a Steam genre) and `platform` (pc, xbox, playstation or switch) narrow the list and combine; `total` is the full count, which can exceed `limit`. There are no prices and no promoted placements. The result also says where signed-in members claim the time-limited free-to-keep giveaways, which are not listed here. Each game links to its page on getcheapgames.com.
- **Latest news, guides, reviews and deals** (`tools.getcheapgames_list_news.get`): Return getcheapgames' latest editorial posts, newest first: news, buying guides, reviews, deals roundups and videos. Use it for gaming news or the site's articles; for prices use search_games or get_game_offers. `tag` keeps one kind, and `query` keeps posts whose title or summary contains its words, ignoring case, among the newest 48; both combine. `country` picks the language, a post's translation where it has one and English otherwise; none found gives an empty list.
