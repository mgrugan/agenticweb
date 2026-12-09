# OKstays

Hotels ranked by real comfort, not commission: efficient AC, comfy beds, soundproof rooms and more

Hosted MCP server `https://okstays.com/api/mcp`, listed in the official MCP registry as `com.okstays/okstays`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Covered destinations** (`tools.okstays_list_cities.get`): Use this when the user asks which destinations OKstays covers, or before planning a trip through a country. Returns every destination with a ranking on okstays.com, with its country, slug and number of places on its lists (hotels, apartments, hostels and guest houses); pass country to list one country only. Read-only, no sign-in.
- **Filters and travel styles** (`tools.okstays_get_filters.get`): Use this to look up the comfort signals and travel styles that search_hotels accepts, when the user's wish doesn't map clearly to one. Returns every filter (id, name, description, category, whether it's a must-have) and every travel style. Plain names also work in search_hotels tags ('quiet', 'wifi'). Read-only, no sign-in.
- **Destination overview** (`tools.okstays_get_city_overview.get`): Use this when the user is still choosing a destination or an area to stay in. Returns how many hotels we score, the average Comfort Score, median price, where its hotels beat and trail the average hotel, the best neighbourhoods with their top hotel, which travel styles it suits, the city tax at a 4-star hotel, when to go (pleasant, cool-night and quiet months, typical weather by month) and, where we have a guide, where to stay: the area for a first visit, quiet nights, nightlife, families and value, with each area's price, comfort, street noise and bars. A request for hotels (e.g. 'quiet hotel
