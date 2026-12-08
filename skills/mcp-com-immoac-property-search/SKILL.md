# immoac.com — Andorra real estate

Search homes for sale and rent in Andorra and get daily Andorra property market prices.

Hosted MCP server `https://www.immoac.com/mcp`, listed in the official MCP registry as `com.immoac/property-search`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search properties for sale or rent** (`search.property_search_search_properties.search`): Search the current listings of immoac.com, a real estate agency in Andorra (also nearby Spain and France). Returns price, bedrooms, surface, location and a link to each listing. Read-only public data.
- **Andorra property prices** (`search.property_search_get_market_prices.get`): Current Andorra housing market figures from the immoac.com observatory: median asking price per m² to buy and to rent, and typical flat prices by number of bedrooms, for Andorra and each parish. Updated daily.
- **Areas with listings** (`search.property_search_list_locations.get`): Areas (Andorran parishes, Spanish provinces, French departments) and villages where immoac.com currently has listings, with counts.
