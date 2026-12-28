# BANYA WORLD

Find bathhouses and saunas by city or location, explore local customs and open venue guides.

Hosted MCP server `https://banyaworld.app/mcp`, listed in the official MCP registry as `app.banyaworld/atlas`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **search** (`places.atlas_search.search`): Search public bathhouses. Prefer city and country filters. Use the returned venue URL when citing a result. Unknown prices are null.
- **countries** (`places.atlas_countries.get`): List countries with listings.
- **cities** (`places.atlas_cities.get`): List cities by country.
- **venues** (`places.atlas_venues.get`): Get venue details by signed id.
- **nearby** (`places.atlas_nearby.get`): Find places within km of lat and lon, default 25 km.
- **recommendations** (`places.atlas_recommendations.get`): Choose travel options. Use country=no and q=fjord for Oslofjord.
