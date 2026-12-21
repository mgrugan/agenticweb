# SnowSure — Snow & Ski

Live ski snow, multi-model forecasts, powder rankings & a grounded Answer Engine for 800+ resorts.

Hosted MCP server `https://www.snowsure.ai/mcp`, listed in the official MCP registry as `ai.snowsure/snow`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Global snow report** (`tools.snow_get_snow_report.get`): The global snow report: resorts ranked by SnowSure score, by forecast, or by recent snowfall. Answers "where has the best snow?" and "top ski resorts right now". Each row carries forecast7dCm and forecastHorizonDays; forecast14dCm is present only for a caller entitled to the fortnight (SnowSure Pro, or a resort in a signed-in reader's My Mountains), so forecastHorizonDays says which total a row holds. Each row also carries forecast7dBands: the seven days at base, mid and summit, each with the elevation its run was made at, because rain at the base can be snow at the summit.
- **Search resorts** (`tools.snow_search_resorts.search`): Finds ski resorts by name, country, region, or US state or Canadian province (name or code, such as "Idaho", "ID" or "BC"). Returns the matching resorts with their slugs and basic conditions.
- **Find fresh powder** (`tools.snow_find_best_powder.search`): Resorts with the freshest snow right now, sorted by snowfall in the last 24 hours. Answers "where is it snowing?" and "where is the fresh powder?".
