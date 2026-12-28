# Taiwan Campsites

Find legal campsites in Taiwan, check if a campsite is legal, and see where it will stay dry.

Hosted MCP server `https://app-api.cubelv.com/mcp/taiwan-campsites`, listed in the official MCP registry as `com.cubelv/taiwan-campsites`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find legal campsites** (`search.taiwan_campsites_find_campsites.search`): Finds campsites in Taiwan that comply with regulations, by area, distance from a point, keyword and kind, and counts compliant and non-compliant campsites by county or township. Data comes from CubeLV's Taiwan open data service (https://cubelv.com/en/mcp/taiwan-campsites/): each call names a method and passes its arguments in args.
- **Find campsites without rain** (`search.taiwan_campsites_find_dry_campsites.search`): Ranks legal campsites by the forecast for the nights of a camping trip in the next few days, driest townships first and strong wind last, with temperatures, wind and active weather warnings, and shows which of the coming days are dry in an area. Data comes from CubeLV's Taiwan open data service (https://cubelv.com/en/mcp/taiwan-campsites/): each call names a method and passes its arguments in args.
