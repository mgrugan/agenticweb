# com.parkinzi/parkinzi

Live Saudi smart-parking data: spots, EV chargers, stats, and blog. Read-only, no auth.

Hosted MCP server `https://parkinzi.com/mcp`, listed in the official MCP registry as `com.parkinzi/parkinzi`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **search** (`data.parkinzi_search.search`): Search PARKINZI for parking spots, EV chargers, covered cities, and blog articles. Returns a list of results with id, title, and url. Use fetch with a result id to get the full record. Queries can be Arabic or English (e.g. 'مواقف الرياض', 'EV charging Jeddah').
- **search_parking_spots** (`data.parkinzi_search_parking_spots.search`): Search live parking spots on PARKINZI by location, free-text query, or EV-charger filter. Returns up to 50 spots with name, coordinates, area, floor, type, and whether they offer EV charging.
- **get_platform_stats** (`data.parkinzi_get_platform_stats.get`): Live PARKINZI platform statistics: total parking spots, EV-charger spots, facilities, and registered users. Numbers come straight from the production database.
- **list_supported_cities** (`data.parkinzi_list_supported_cities.get`): List Saudi cities/areas where PARKINZI has recorded parking spots, sorted by number of spots descending.
- **search_blog_posts** (`data.parkinzi_search_blog_posts.search`): Search the PARKINZI blog for articles about smart parking, EV charging, Saudi cities, Vision 2030, and related topics. Returns titles, summaries, publish dates, and URLs.
- **get_app_info** (`data.parkinzi_get_app_info.get`): Get core information about the PARKINZI app: download links, supported platforms, languages, contact email, and a one-paragraph description.
