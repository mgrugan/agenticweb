# LsTuvi - Tử Vi & Lịch âm

Vietnamese Tử Vi charts, lunar calendar, good-day finder and age compatibility. Free, no sign-in.

Hosted MCP server `https://lstuvi.com/mcp`, listed in the official MCP registry as `com.lstuvi/tuvi`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get lunar calendar day** (`tools.tuvi_get_lunar_day.get`): Returns the Vietnamese lunar calendar entry for one Gregorian date (default today): lunar date, can chi, hoàng đạo or hắc đạo day, trực, lunar mansion, ages that clash with the day, taboo days and the auspicious hours.
- **Find good days in a month** (`tools.tuvi_find_good_days.search`): Ranks the days of one Gregorian month for an activity (wedding, opening a shop, moving house, signing a contract, travel…) by Vietnamese day-selection rules, optionally checked against the birth years of the people involved. Returns the best days with reasons and good hours, and the days to avoid.
- **Find compatible birth years** (`tools.tuvi_find_compatible_birth_years.search`): For one person's birth year and gender, scores every partner birth year within a range by the same Vietnamese age-matching rules and returns the best and worst matching years.
- **Get 2027 outlook by birth year** (`tools.tuvi_get_2027_forecast_by_birth_y.get`): Returns the traditional facts for a birth year in the lunar year 2027 (Đinh Mùi): age, relation of the birth branch and stem with the year, element relation, Tam Tai, Kim Lâu, and the yearly palace for men and women.
- **Search lstuvi articles** (`tools.tuvi_search_articles.search`): Searches the Vietnamese articles published on lstuvi.com about Tử Vi, palaces, stars, the lunar calendar and yearly outlooks. Returns titles, slugs and short descriptions.
- **Get lstuvi prices** (`tools.tuvi_get_pricing.get`): Returns which lstuvi.com features are free and the current prices of the paid ones: detailed chart reading, couple reading, Tử Vi chat packages and coin top-up packages.
