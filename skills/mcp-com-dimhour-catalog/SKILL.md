# Dim Hour

Search 19,000+ verified places to eat and drink across 24 cities, each with a 0-100 quality score.

Hosted MCP server `https://mcp.dimhour.com/mcp`, listed in the official MCP registry as `com.dimhour/catalog`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List cities** (`search.catalog_list_cities.get`): List the 28 cities Dim Hour covers, with the city key to pass to the other tools.
- **Search venues** (`search.catalog_search_venues.search`): Browse and filter Dim Hour's restaurant, bar and venue catalog by cuisine, neighborhood, price, score, award or happy hour. Pass `city` to search one city, or OMIT `city` to search every venue across every city at once (e.g. 'best ramen anywhere', 'michelin spots'). To plan one outing in one city, use find_places; to find a dish on a menu, use search_menus. Returns ranked matches with score (0-100 quality), price tier, neighborhood, happy-hour info, and a dimhour.com link. Free-text `query` matches each content word individually across cuisine, dish, vibe, and name (filler like 'best' or 'toni
- **List new venues** (`search.catalog_list_new_venues.get`): Venues recently added to the Dim Hour catalog — across all 28 cities or one city. Use for 'what's new on Dim Hour' / new-opening alerts / weekly digests. Scored places to eat and drink come first; hotels, malls, museums and landmarks carry no `score` and follow them. Recency orders within each group. Dates earlier than 2026-06-06 are estimates reconstructed from history.
- **Search Dim Hour** (`search.catalog_search.search`): Answer a one-line question about where to eat or drink across all 28 cities, by cuisine, dish, neighborhood, city, vibe or award. Takes only `query` and returns ranked venues with a dimhour.com link and an id for `fetch`. Made for clients that need the search/fetch pair, such as ChatGPT; use search_venues when you want filters or numeric ids.
