# Camping Australia

Search campsites, caravan parks and free camps in Australia, the US, Canada, NZ, Argentina, Chile.

Hosted MCP server `https://mcp.campingaustralia.com.au/mcp`, listed in the official MCP registry as `au.com.trip-planner/camping-australia`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search campsites** (`search.camping_australia_search_campsites.search`): Search campsites, caravan parks, free camps and other accommodation by place name, region, state, map coordinates, listing type and features. Returns matching listings with name, location, rating, features and images. Coverage: Australia (the default), the United States (federal, BLM and national-forest campgrounds plus free camping), Canada, New Zealand, Argentina and Chile. The country parameter selects one country per search; results from different countries are not mixed. Feature filtering: the features array takes exact feature names, and only listings that have every listed feature are r
- **List camping regions** (`search.camping_australia_get_regions.get`): List camping and accommodation regions with the number of listings in each, optionally filtered by state. Useful for browsing by area when there is no specific destination yet.
- **List campsite features** (`search.camping_australia_get_features.get`): List every feature and amenity a campsite listing can have, optionally filtered by category. These are the exact names search_campsites accepts in its features filter.
- **Search camping gear store** (`search.camping_australia_search_products.search`): Search camping gear, outdoor products and accessories sold in the Camping Australia store, by keyword and/or product category. Returns matching products with name, brand, price, image and stock details.
