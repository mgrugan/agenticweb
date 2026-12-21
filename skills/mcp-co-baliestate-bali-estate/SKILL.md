# Bali Estate

Bali villas, apartments and land to rent or buy, with median asking prices by area and guides.

Hosted MCP server `https://baliestate.co/api/mcp`, listed in the official MCP registry as `co.baliestate/bali-estate`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Bali homes and land** (`tools.bali_estate_search_homes.search`): Search villas, apartments and land in Bali for rent or for sale, by area, bedrooms, budget, pool, tenure and length of stay. Returns the matching count and up to 10 homes with price, size, a comparison with similar homes, a photo and the page link. A rent quoted per year (price_per year) is filtered and sorted by its price_per_month_idr, the yearly price / 12, as the site does.
- **Search Bali property guides** (`tools.bali_estate_search_guides.search`): Find Bali Estate's guides and answered questions on renting, buying, leasehold vs freehold, visas, taxes, costs and areas. Returns titles, summaries, short answers where there is one, and links. With lang, searches and links the guides translated into it.
