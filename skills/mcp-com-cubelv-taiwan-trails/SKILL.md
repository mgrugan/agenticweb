# Taiwan Trails

Taiwan hiking trail closures, difficulty and mountain hut beds left by date, with alerts.

Hosted MCP server `https://app-api.cubelv.com/mcp/taiwan-trails`, listed in the official MCP registry as `com.cubelv/taiwan-trails`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find hiking trails** (`tools.taiwan_trails_find_trails.search`): Finds hiking trails and mountain routes in Taiwan by name, area, distance from a point, difficulty, length and whether they are open, with the closure notice when there is one. Data comes from CubeLV's Taiwan open data service (https://cubelv.com/en/mcp/taiwan-trails/): each call names a method and passes its arguments in args.
- **Get trail closures** (`tools.taiwan_trails_get_trail_closures.get`): Trails that are closed, partly closed or under a caution right now, and trails whose status changed recently, including ones that reopened. Data comes from CubeLV's Taiwan open data service (https://cubelv.com/en/mcp/taiwan-trails/): each call names a method and passes its arguments in args.
- **Find mountain huts with beds left** (`tools.taiwan_trails_find_mountain_huts.search`): Mountain huts and campsites across Taiwan's high mountains with the beds and camping places left on a date, the next dates with places, and the day-by-day availability of one hut. Data comes from CubeLV's Taiwan open data service (https://cubelv.com/en/mcp/taiwan-trails/): each call names a method and passes its arguments in args.
