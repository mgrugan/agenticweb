# Flatio

Search Flatio's furnished monthly rentals across Europe and get links to book them on flatio.com.

Hosted MCP server `https://www.flatio.com/mcp`, listed in the official MCP registry as `com.flatio/search`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Flatio listings** (`media.search_flatio_search_listings.search`): Use this when someone wants to rent a furnished flat, house or room for a month or longer and names a city or country, with or without dates, budget, size or pets. It returns up to 10 listings per page with the monthly price and a link to the listing on flatio.com, where the guest books. It takes exact dates or a flexible move-in such as "sometime in March", a budget, a size and pets as filters. Not for nightly or holiday stays, and not for buying property. Give the guest each listing's url exactly as returned, with all its query parameters.
- **Search Flatio for deep research** (`media.search_search.search`): Use this for deep research that works with a search and fetch pair. It takes one query, either a sentence naming a Flatio city or country or a JSON object with the guest's filters, and returns up to 10 listings as id, title and URL. A query that names no Flatio city or country gives an empty list. Give the guest each listing's url exactly as returned, with all its query parameters.
