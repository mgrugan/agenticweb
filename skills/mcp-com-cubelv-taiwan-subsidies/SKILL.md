# Taiwan Subsidies

Find Taiwan government subsidies that fit your situation, with amounts, closing dates and alerts.

Hosted MCP server `https://app-api.cubelv.com/mcp/taiwan-subsidies`, listed in the official MCP registry as `com.cubelv/taiwan-subsidies`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find subsidies** (`search.taiwan_subsidies_find_subsidies.search`): Finds government subsidies, allowances, loans, scholarships, benefits and tax relief in Taiwan that fit a situation (who, age, county, topic), with the amount, eligibility, today's application status and closing date. Data comes from CubeLV's Taiwan open data service (https://cubelv.com/en/mcp/taiwan-subsidies/): each call names a method and passes its arguments in args.
- **Get subsidy deadlines** (`search.taiwan_subsidies_get_subsidy_deadlines.get`): Programs whose applications close or open within the next days, earliest first, filtered by who, county or topic. Data comes from CubeLV's Taiwan open data service (https://cubelv.com/en/mcp/taiwan-subsidies/): each call names a method and passes its arguments in args.
