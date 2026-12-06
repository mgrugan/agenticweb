# Livuma — Bali rental & property search

Search Bali villas, apartments and homes for rent or sale; live availability and prices.

Hosted MCP server `https://livuma.com/mcp`, listed in the official MCP registry as `com.livuma/homes`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search listings** (`search.homes_search_listings.search`): Searches Livuma's live Bali rental and property-sale inventory with the same results, filters and prices as the livuma.com search page. Returns { items, page, pageSize, total, hasMore, filteredAfterPaging }. Each item has the canonical url, the primary photo, the price for this search (the stay total when dates are given, otherwise the per-period rate), the host's rates and minimum stays, amenities, rating, coordinates and isBookable. `total` is the number of database matches. When `filteredAfterPaging` is true, the exact per-stay price was applied after paging, so a page can hold fewer items 
- **Get search options** (`search.homes_get_search_options.search`): Returns the valid listing-search values: property types, ownership types, common areas, currencies, rental modes and amenity names, plus notes on paging, budgets and bookability.
