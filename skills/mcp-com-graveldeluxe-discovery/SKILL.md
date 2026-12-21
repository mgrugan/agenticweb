# GravelDeluxe

Discover human-ridden gravel and bikepacking routes from a curated German-language catalog.

Hosted MCP server `https://tools.graveldeluxe.com/mcp`, listed in the official MCP registry as `com.graveldeluxe/discovery`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Gravel-Artikel entdecken** (`shopping.discovery_search_articles.search`): Browse destination guides, stories and event coverage. Articles may lack route data. For specific rides use search_routes. Use the returned link_label and canonical_url for recommendations.
- **Gravel-Touren finden** (`shopping.discovery_search_routes.search`): Find existing rides or stages grouped by source article. Recommend only matching_tours using their own measurements. Every result has a matching route. Use the returned link_label and canonical_url for recommendations.
- **Tourensammlungen finden** (`shopping.discovery_search_collections.search`): Find curated sets of tours grouped by article. Numeric bounds apply to a matching member shown as matching_tour, never to the full set. Use the returned link_label and canonical_url for recommendations.
- **Regionen und Orte finden** (`shopping.discovery_resolve_places.get`): Disambiguate a destination and compare published coverage. Counts describe articles and their contents. For an unambiguous place search directly. Use the returned link_label and canonical_url for recommendations.
