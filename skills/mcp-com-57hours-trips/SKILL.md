# 57hours Trips

Search guided outdoor adventures on 57hours: open dates, spots left and prices.

Hosted MCP server `https://mcp.57hours.com/trips`, listed in the official MCP registry as `com.57hours/trips`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search 57hours trips** (`search.trips_search_trips.search`): Find 57hours guided adventures that can be booked now. Every result has at least one open departure matching the filters and comes with its next matching departure and its lowest matching price. Returns {trips: [...], totalMatches, nextOffset}. When a keyword query matches no trip on all its words, it is retried on any word and `matchedAllTerms` is false.
- **List activities, countries and currencies** (`search.trips_list_facets.get`): The activities and countries that have bookable trips right now, each with its trip count, plus the currencies prices can be shown in. Use the names as search_trips' activity and country filters.
