# Sidetrip Countries

Country facts, World Bank data and live ECB exchange rates. Demo by Sidetrip Connect. No key.

Hosted MCP server `https://demo-countries.sidetrip.ai/mcp`, listed in the official MCP registry as `ai.sidetrip.connect/countries`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **find_country** (`finance.countries_find_country.search`): Look up a country by common name, ISO 3166 alpha-2 or alpha-3 code, or capital city. Returns the name, codes, capital, region, population, area, languages, currencies, and flag. Use this for a single country profile. Population here is the countries.dev figure; use get_indicator with population for the World Bank series.
- **list_common_indicators** (`finance.countries_list_common_indicators.get`): List the indicator aliases get_indicator accepts, with the World Bank id, name, and unit. Optionally filter by text in the alias, id, or name. This list is local and does not call the network.
- **list_countries** (`finance.countries_list_countries.get`): List countries. The region and currency filters are optional: omit both to return every country. Regions: Africa, Americas, Asia, Europe, Oceania, Antarctic. Pass a region, an ISO 4217 currency, or both to keep only that currency inside the region. Returns a compact roster, not a full profile.
- **fx_rates** (`finance.countries_fx_rates.get`): Convert an amount with European Central Bank reference rates via Frankfurter. Defaults to the latest USD rates. Pass date as YYYY-MM-DD for the rate on that day, or the previous business day when the market was closed. No API key.
