# Vice City: GTA 6 data

Sourced GTA 6 data: characters, places, vehicles, missions and the Leonida map, in 14 languages.

Hosted MCP server `https://vice-city.app/mcp`, listed in the official MCP registry as `app.vice-city/gta6`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search GTA VI data** (`places.gta6_search_catalog.search`): Search everything in Vice City App's GTA VI API (catalogue entries and map places, pins, landmarks and districts) by name or keyword, in any of the site's 14 languages (en, fr, es, pt, de, it, ar, pl, ru, tr, ja, ko, zh, nl). Returns up to `limit` entries (default 5), spoilers left out unless asked.
- **Find a place on the GTA VI map** (`places.gta6_find_on_map.search`): Find places on the Leonida map by name or by kind (a store chain such as Ammu-Nation, a business, a landmark, a district, a kind of map pin). Returns every match with a link to the exact point on the interactive map, or to the district center for a whole area. With `near` (a district or place name), results are sorted by straight-line distance from it, in meters.
- **Latest GTA VI news** (`places.gta6_latest_news.get`): List the latest GTA VI news and site updates from Vice City App, newest first, with their date and link.
