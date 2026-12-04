# Buzzedin

Find NYC rental apartments by budget, neighborhood, commute and amenities, with deal scores.

Hosted MCP server `https://buzzedin.com/mcp`, listed in the official MCP registry as `com.buzzedin/nyc-apartments`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search NYC apartments** (`shopping.nyc_apartments_search_listings.search`): Searches active NYC rental listings from StreetEasy, LeaseBreak, NYBits, Reddit, and building websites, plus lease takeovers posted on Buzzedin. Supports price, bedrooms, neighborhoods, boroughs, move-in dates, commute time to an address, distance to places (subway, grocery, a named store), amenities, rent-stabilized buildings, lease takeovers, and apartment qualities like natural light or quiet. Returns up to 8 listings with a deal-score estimate, how each rent compares to its neighborhood median, selected structured features such as laundry, outdoor space, pets and light, plus a public detai
