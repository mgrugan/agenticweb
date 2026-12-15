# KnowNottingHill

Curated places in Notting Hill, London: restaurants, coffee, pubs, parks and shops.

Hosted MCP server `https://knownottinghill.com/mcp`, listed in the official MCP registry as `com.knownottinghill/places`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List Notting Hill places** (`tools.places_list_places.get`): Curated places in Notting Hill, optionally filtered by category, use-case tag or featured picks. Each result links to its https://knownottinghill.com/place/{slug} page. rankedUrl is https://knownottinghill.com/best/{category} for coffee, restaurant, pub, bakery, park, shop, and https://knownottinghill.com/best for every other category.
- **Find nearby Notting Hill places** (`tools.places_nearby_places.get`): Nearest curated Notting Hill places to a WGS84 coordinate, with distance in metres. For places near a station or another place in the guide, take the coordinate from get_place (stations are places in category transport) and filter by category here.
- **Search Notting Hill places** (`tools.places_search_places.search`): Filter curated Notting Hill places by category, sub-zone, tags, featured picks or text, ranked the same way as the published best-of lists. Every field carries its source; addresses, coordinates, hours and websites are not included, so call get_place for them. It cannot filter by opening hours: for what is open now, search here, then read openNow from get_place for each candidate. bestOfUrl is included only for coffee, restaurant, pub, bakery, park, shop.
- **List Notting Hill guides** (`tools.places_list_guides.get`): Published Notting Hill themed guides (for example https://knownottinghill.com/guides/brunch), with sourced titles, summaries and place counts.
