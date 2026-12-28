# Taiwan Holidays and Almanac

Taiwan holidays, long weekends, lunar dates, good days to move or marry, and lunar date reminders.

Hosted MCP server `https://app-api.cubelv.com/mcp/taiwan-holidays`, listed in the official MCP registry as `com.cubelv/taiwan-holidays`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get holidays** (`tools.taiwan_holidays_get_holidays.get`): Holidays, observed days off and make-up workdays in a year or date range, with the number of office days and days off. Data comes from CubeLV's Taiwan open data service (https://cubelv.com/en/mcp/taiwan-holidays/): each call names a method and passes its arguments in args.
- **Get long weekends** (`tools.taiwan_holidays_get_long_weekends.get`): Runs of three or more consecutive days off in a year, and the leave days that would join them into longer breaks. Data comes from CubeLV's Taiwan open data service (https://cubelv.com/en/mcp/taiwan-holidays/): each call names a method and passes its arguments in args.
