# FinLek

Published prices and rates in Albania: dentists, home loans, savings, phone, insurance.

Hosted MCP server `https://finlek.com/mcp`, listed in the official MCP registry as `com.finlek/finlek`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search offers and prices** (`tools.finlek_search_offers.search`): Start here. Lists current prices and rates in Albania by category, city, company, currency or words, with source and check date. Returns many offers; use get_offer for one in full.
- **Search companies** (`tools.finlek_search_providers.search`): Use it to find which banks, insurers, telecom companies or dental clinics there are in a category or city, or the slug of a company. Returns companies with city, website and number of offers, not prices.
- **Compare dental treatment prices** (`tools.finlek_list_dental_prices.get`): Use it to compare what Albanian clinics charge for a dental treatment such as an implant, crown or veneer. Returns published prices, cheapest first within each currency, with unit, material, what the price covers and its source. Compare only prices of the same unit and material.
- **Compare savings** (`tools.finlek_compare_savings.get`): Use it when somebody asks where their money earns the most in Albania. Give amount, currency and months (0 if they may need it any day), and who or money_at if they said so. Returns the interest left after tax for each bank, its conditions and its source. Tell the person every condition.
- **Price insurance for a vehicle** (`tools.finlek_price_vehicle_insurance.get`): Use it for what car, motorbike, van, truck or bus insurance costs in Albania: compulsory cover (tpl), a Green Card for driving abroad, border insurance for a foreign car, or kasko. Ask for the engine, the year and claims of a car, or for the days. Returns the price at each insurer that publishes one, cheapest first, and how it is made up. "question" shows what was assumed: say it.
