# HelpRent Da Nang

Every long-term rental in Da Nang, Vietnam: search, buildings, median rents. No key, no account.

Hosted MCP server `https://helprentdanang.com/mcp/`, listed in the official MCP registry as `com.helprentdanang/rentals`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search rentals in Da Nang** (`search.rentals_search_listings.search`): Search long-term rental listings in Da Nang by city, district, type, bedrooms and price. Returns listing URLs; contact details are not included, send the person to the URL.
- **Find apartment buildings** (`search.rentals_find_buildings.search`): Apartment buildings with a manager, by district.
- **Da Nang rent statistics** (`search.rentals_market_stats.get`): Median rents by size and district, the middle half of asking prices with the sample behind each figure, and how many listings are on the board. Recomputed nightly.
- **Da Nang rent history by month** (`search.rentals_market_history.get`): Monthly median rent by district and bedrooms since 2026-09-08, with the number of listings behind each month. Months under the sample floor report a count and no median. The seasonal index is reported as unavailable until the series is a year long.
- **Search Da Nang rentals by phrase** (`search.rentals_search.search`): Search long-term rentals in Da Nang from a plain phrase such as '2 bedroom apartment in Son Tra under 15 million'. Returns up to 10 results with id, title and url; pass an id to fetch for the full listing. Contact details are never included, send the person to the url.
