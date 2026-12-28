# Taiwan Fuel Prices

Gasoline and diesel prices in Taiwan, next week's change, history, gas stations and alerts.

Hosted MCP server `https://app-api.cubelv.com/mcp/taiwan-fuel-prices`, listed in the official MCP registry as `com.cubelv/taiwan-fuel-prices`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get fuel prices** (`tools.taiwan_fuel_prices_get_fuel_prices.get`): Today's gasoline and diesel prices in Taiwan, how much they change next week once announced, and what a fill costs now and after the change. Data comes from CubeLV's Taiwan open data service (https://cubelv.com/en/mcp/taiwan-fuel-prices/): each call names a method and passes its arguments in args.
- **Get fuel price history** (`tools.taiwan_fuel_prices_get_price_history.get`): Past gasoline and diesel prices in Taiwan week by week with the high, low and average, or only the adjustments: when prices moved and by how much. Data comes from CubeLV's Taiwan open data service (https://cubelv.com/en/mcp/taiwan-fuel-prices/): each call names a method and passes its arguments in args.
- **Get crude oil prices** (`tools.taiwan_fuel_prices_get_crude_prices.get`): WTI, Dubai and Brent crude oil prices by day, week or month, with the Dubai and Brent blend that Taiwan's pump prices follow. Data comes from CubeLV's Taiwan open data service (https://cubelv.com/en/mcp/taiwan-fuel-prices/): each call names a method and passes its arguments in args.
- **Find gas stations** (`tools.taiwan_fuel_prices_find_gas_stations.search`): Gas stations in Taiwan in an area or near a point, with opening hours, fuels, self-service pumps and a map link. Data comes from CubeLV's Taiwan open data service (https://cubelv.com/en/mcp/taiwan-fuel-prices/): each call names a method and passes its arguments in args.
