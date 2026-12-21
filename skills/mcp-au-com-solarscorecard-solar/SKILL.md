# Solar Scorecard

Australian home solar and battery prices, rebates, solar plans by postcode, payback, quote checks.

Hosted MCP server `https://solarscorecard.com.au/mcp`, listed in the official MCP registry as `au.com.solarscorecard/solar`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Places covered** (`tools.solar_list_locations.get`): The states and cities Solar Scorecard has figures for, with each city's state, STC zone, which price index it uses and its page. Optional state filter.
- **Home battery prices** (`tools.solar_get_battery_prices.get`): Installed home battery prices by model (usable kWh and price range before the federal discount), the Cheaper Home Batteries discount on each at today's rate, and the price after it. AUD, GST inclusive.
- **Solar Scorecard Price Index** (`tools.solar_get_price_index.get`): The Solar Scorecard Price Index: the national headline price for a 6.6 kW system (standard and premium offers), dollars per watt, the national price by size and each monthly reading so far, with how the index is defined.
- **Battery rebate calculator** (`tools.solar_calculate_battery_rebate.get`): The federal Cheaper Home Batteries discount for a battery of a given usable capacity: eligible kWh by tier, certificates at the factor for the install date, and dollars. Also the figure after the next step-down. Tiers and factor depend on the install date: 100% to 14 kWh, 60% to 28 and 15% to 50 until 28 February 2027; smaller shares from March 2027, and nothing above 25 kWh from April 2027. Same method as the site's battery rebate calculator.
