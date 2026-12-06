# AI Find Me directory

Search a free directory of businesses and web shops and read their fact cards.

Hosted MCP server `https://aifindme.com/mcp`, listed in the official MCP registry as `com.aifindme/directory`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search businesses** (`search.directory_search_businesses.search`): Search the AI Find Me business directory by words (a service, product, business name or feature), category and/or city. A sentence works too: small words ("where", "buy", "the") and shop words are ignored, plurals and accents don't matter, a country named last becomes a filter, a web address finds its listing. Listings with every word come first; when none has them all, the answer says relaxed: true and has listings with some. Returns up to 25 matching businesses a call (offset for the next ones, while hasMore is true; verified_only keeps the listings someone proved they run) with slug, name, 
- **List new listings** (`search.directory_list_new_listings.get`): Businesses newly listed in the directory since a date (default: the last 7 days, at most 90 days back), newest first, with their listing date; kind "shop" keeps the web shops, country one country, offset the next page while hasMore is true. Poll it to learn about new shops and businesses; get_business and get_products give the facts.
- **List categories** (`search.directory_list_categories.get`): List the directory categories with their keys (for the category argument of search_businesses) and how many businesses each has.
- **List cities** (`search.directory_list_cities.get`): List the cities that have listings, most listings first, with the value to pass as the city argument of search_businesses. Optionally only cities with listings in one category.
