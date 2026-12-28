# Taiwan Social Housing

Find social housing open for applications in Taiwan, check income limits and get alerts.

Hosted MCP server `https://app-api.cubelv.com/mcp/taiwan-social-housing`, listed in the official MCP registry as `com.cubelv/taiwan-social-housing`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find social housing calls** (`search.taiwan_social_housin_find_housing_calls.search`): Finds social housing in Taiwan that is accepting applications now or opens soon, by county, district, room type or operator, with the application period, draw date, homes, rent range and where to apply. Data comes from CubeLV's Taiwan open data service (https://cubelv.com/en/mcp/taiwan-social-housing/): each call names a method and passes its arguments in args.
- **Compare with housing limits** (`search.taiwan_social_housin_check_housing_limits.get`): Compares a household's income, real estate and movable assets with the latest published social housing limits in each county or city, or lists the limits. Data comes from CubeLV's Taiwan open data service (https://cubelv.com/en/mcp/taiwan-social-housing/): each call names a method and passes its arguments in args.
- **Get Taipei rents and waiting lists** (`search.taiwan_social_housin_get_taipei_rents.get`): Monthly rents, floor area, vacancies and people waiting for each social housing building in Taipei City, and how many applications the latest round received. Data comes from CubeLV's Taiwan open data service (https://cubelv.com/en/mcp/taiwan-social-housing/): each call names a method and passes its arguments in args.
