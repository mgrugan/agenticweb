# Taiwan Cafes

Cafes in Taiwan by area or station, with power outlets, time limits, Wi-Fi, hours and ratings.

Hosted MCP server `https://app-api.cubelv.com/mcp/taiwan-cafes`, listed in the official MCP registry as `com.cubelv/taiwan-cafes`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find cafes** (`tools.taiwan_cafes_find_cafes.search`): Finds cafes in Taiwan by area, distance from a point, keyword, power outlets, seating time limit, Wi-Fi, quietness, closing time, price and occasion, best rated first, with the guides that rank them. Data comes from CubeLV's Taiwan open data service (https://cubelv.com/en/mcp/taiwan-cafes/): each call names a method and passes its arguments in args.
- **Find cafe guides** (`tools.taiwan_cafes_find_cafe_guides.search`): Finds CubeLV's ranked guides to cafes in Taiwan, one topic each, such as cafes near Zhongshan Station, late-night cafes or cafes with no time limit, with links and update dates. Data comes from CubeLV's Taiwan open data service (https://cubelv.com/en/mcp/taiwan-cafes/): each call names a method and passes its arguments in args.
