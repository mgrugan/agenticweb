# MeltValue

Live gold, silver, platinum and palladium spot prices plus melt value math for scrap and US coins.

Hosted MCP server `https://meltvalue.com/mcp`, listed in the official MCP registry as `com.meltvalue/meltvalue`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Live metal spot prices** (`tools.meltvalue_get_spot_prices.get`): Current spot prices for gold, silver, platinum and palladium in US dollars, per troy ounce and per gram, with the change for the day. Data from MeltValue.com.
- **Price of one metal** (`tools.meltvalue_get_metal_price.get`): Current spot price of one precious metal in US dollars per troy ounce, gram and kilogram, with the change for the day. Data from MeltValue.com.
- **US coin melt value** (`tools.meltvalue_get_coin_melt_value.get`): Melt value in US dollars of common US gold and silver coins at the live spot price, based on each coin's precious metal content. Collector value can be higher. Calculation by MeltValue.com.
