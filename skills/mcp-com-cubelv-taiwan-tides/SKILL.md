# Taiwan Tides and Sunrise

Taiwan tides, waves, marine warnings and calmer hours, plus sunrise, meteor showers and stargazing.

Hosted MCP server `https://app-api.cubelv.com/mcp/taiwan-tides`, listed in the official MCP registry as `com.cubelv/taiwan-tides`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get marine warnings** (`tools.taiwan_tides_get_marine_warnings.get`): Swell, rogue wave risk, typhoon and strong wind warnings on the coast of Taiwan, and the coastal waters forecast. Data comes from CubeLV's Taiwan open data service (https://cubelv.com/en/mcp/taiwan-tides/): each call names a method and passes its arguments in args.
- **Find coastal spots** (`tools.taiwan_tides_find_sea_spots.search`): Beaches, fishing harbors, shore fishing, dive and surf spots in Taiwan by area, kind or distance. Data comes from CubeLV's Taiwan open data service (https://cubelv.com/en/mcp/taiwan-tides/): each call names a method and passes its arguments in args.
