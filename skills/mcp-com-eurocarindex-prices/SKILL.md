# EuroCarIndex

Used-car asking prices, price history and import costs across eight European markets.

Hosted MCP server `https://eurocarindex.com/mcp`, listed in the official MCP registry as `com.eurocarindex/prices`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Prices by model generation (incl. classics)** (`shopping.prices_get_generation_prices.get`): Dealer asking prices of specific model generations, classic and current (e.g. BMW M3 E46 or G80, Porsche 911 997 or 992, VW Golf Mk7 or Mk8), with splits by registration year, mileage band and country. Filter by make, model or a free-text query.
- **List car makes** (`shopping.prices_list_makes.get`): Every car make EuroCarIndex publishes used-car prices for, with the number of models and adverts and the markets covered. Optional filter by name.
- **Used-car market of a country** (`shopping.prices_get_country_market.get`): One country's used-car market: median asking price and spread of all cars on sale, the price distribution, splits by fuel, body, gearbox and mileage, the most listed models, the weekly change of asking prices of cars still for sale, the price-cut share and the fuel mix.
- **Find used cars by budget** (`shopping.prices_find_cars_by_budget.search`): Models whose median asking price in a country is within a budget, optionally of one body type, cheapest first (firm samples only); with electric = true, each electric model's newest registration year whose median fits the budget (at least 10 cars), newest first.
- **Market rankings** (`shopping.prices_get_market_rankings.get`): The site's ranking tables: depreciation_slowest / depreciation_fastest (yearly value change from age 3 to 4), price_cuts (highest share of cars with a price cut, per market), cheapest_country (most listed models with a clear like-for-like cheapest country).
- **Market insights across Europe** (`shopping.prices_get_market_insights.get`): The weekly market figures behind the news pages: price-cut share by country, the same-car asking-price index across models, how many models each country is cheapest for, value retention by fuel (last year's cars vs four years older), the fuel mix and the one- and two-week change of asking prices of cars still for sale.
