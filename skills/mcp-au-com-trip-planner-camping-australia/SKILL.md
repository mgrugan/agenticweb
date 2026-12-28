# Camping Australia

Search campsites, caravan parks and free camps in Australia, the US, Canada, NZ, Argentina, Chile.

Hosted MCP server `https://mcp.campingaustralia.com.au/mcp`, listed in the official MCP registry as `au.com.trip-planner/camping-australia`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search campsites** (`search.camping_australia_search_campsites.search`): Search campsites, caravan parks, free camps and other accommodation by place name, region, state, map coordinates, listing type and features. Returns matching listings with name, location, rating, features and images. A place name returns the listings with that name and then what is closest to the place; matched_place says which place and state was used, and total is the number of matches. A drive such as 'Cairns to Cape Tribulation' returns the camps along the road, each with km_along_route and off_route_km. When a name fits more than one place, needs_answer is true and place_options lists th
- **List camping regions** (`search.camping_australia_get_regions.get`): List camping and accommodation regions with the number of listings in each, optionally filtered by state. Useful for browsing by area when there is no specific destination yet.
- **List campsite features** (`search.camping_australia_get_features.get`): List the features and amenities campsite listings share, most used first, with how many listings have each. search looks through all of them, including rare ones. These are the exact names search_campsites accepts in its features filter.
- **Search camping gear store** (`search.camping_australia_search_products.search`): Search camping gear, outdoor products and accessories sold in the Camping Australia store, by keyword and/or product category. Returns matching products, best match first, with name, brand, price, image and stock_status: in_stock, low_stock or out_of_stock.
