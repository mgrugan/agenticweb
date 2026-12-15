# KnowFulham

Curated places in Fulham, London: restaurants, coffee, pubs, parks and shops.

Hosted MCP server `https://knowfulham.com/mcp`, listed in the official MCP registry as `com.knowfulham/places`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List Fulham places** (`tools.places_list_places.get`): Curated places in Fulham, optionally filtered by category, use-case tag or featured picks. Each result links to its https://knowfulham.com/place/{slug} page. rankedUrl is https://knowfulham.com/best/{category} for coffee, restaurant, pub, bakery, park, shop, and https://knowfulham.com/best for every other category.
- **Find nearby Fulham places** (`tools.places_nearby_places.get`): Nearest curated Fulham places to a WGS84 coordinate, with distance in metres. For places near a station or another place in the guide, take the coordinate from get_place (stations are places in category transport) and filter by category here.
- **Search Fulham places** (`tools.places_search_places.search`): Filter curated Fulham places by category, sub-zone, tags, featured picks or text, ranked the same way as the published best-of lists. Every field carries its source; addresses, coordinates, hours and websites are not included, so call get_place for them. It cannot filter by opening hours: for what is open now, search here, then read openNow from get_place for each candidate. bestOfUrl is included only for coffee, restaurant, pub, bakery, park, shop.
- **List Fulham guides** (`tools.places_list_guides.get`): Published Fulham themed guides (for example https://knowfulham.com/guides/brunch), with sourced titles, summaries and place counts.
