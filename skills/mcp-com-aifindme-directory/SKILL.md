# AI Find Me directory

Search a free directory of businesses and web shops and read their fact cards.

Hosted MCP server `https://aifindme.com/mcp`, listed in the official MCP registry as `com.aifindme/directory`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search businesses** (`search.directory_search_businesses.search`): Search by words or a sentence, category, city or country. Returns up to 25 short cards with total and hasMore (relaxed: true when no listing has every word). Then get_business or get_products with a slug. sort "most_read": the most viewed first, when the directory has that order switched on and the list has no query, category, city or verified_only (all countries or one, shops_only or not): every opening of each business’s page and its copies, reloads included, each counted once: by people, AI assistants, AI crawlers, search engines and any other program, scripts and scrapers included, also th
- **List new listings** (`search.directory_list_new_listings.get`): Listings added since a date (default 7 days ago, at most 90), newest first. Example: {"since":"2026-12-01","kind":"shop","country":"GB"} → {"total":…,"hasMore":…,"results":[{"slug":"…","listedSince":"…"}]}
- **List categories** (`search.directory_list_categories.get`): The category keys for search_businesses, with counts. Example: {} → [{"key":"retail","businesses":…}]
- **List cities** (`search.directory_list_cities.get`): Cities with listings, most first, with the key for the city argument of search_businesses. Example: {"limit":10} → [{"key":"…","businesses":…}]
