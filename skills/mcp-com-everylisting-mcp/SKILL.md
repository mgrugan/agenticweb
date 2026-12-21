# EveryListing: Dominican Republic real estate

Every public property listing in the Dominican Republic: search, comparables, market stats, guides.

Hosted MCP server `https://mcp.everylisting.com/mcp`, listed in the official MCP registry as `com.everylisting/mcp`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search property listings** (`search.mcp_search_listings.search`): Find properties for sale or rent (Dominican Republic first) matching criteria. Returns up to 20 listing cards (id, EL code, price with USD, size, place, tier, image allowed by the listing's presentation level, attribution with the EveryListing page and the source link) and a search_handle for refine_search ("cheaper", "add a pool", "next page"). Prices filter in US dollars. Use resolve_location for unclear place names. missing_criteria lists what would narrow the search most, in priority order — ask the person about the first one when results are too many.
- **New and reduced since a date** (`search.mcp_whats_new.get`): Listings matching a search that were added, or had their price cut, since a date (default: the last 7 days), newest first. A search_handle or a few criteria.
- **Developments and projects** (`search.mcp_find_developments.search`): New developments and multi-unit projects matching a search, each once: units, price/bedroom/size ranges, the cheapest unit. A search_handle or a few criteria.
- **Market overview** (`search.mcp_market_overview.get`): Market statistics by place, period or criteria: compare cities or provinces (view "places": median price per m², listings, gross rental yield, time on market), price momentum per city ("momentum"), one area's report ("area_report", needs province; by type, bedrooms and tier inside), or statistics and a daily series for a place and tier ("insights"). Not an appraisal. For "the typical rent of a 1-bed apartment in X", call search_listings with those criteria and stats: true (price_stats: median and middle half of every matching asking price): these views are not computed per type or bedroom coun
