# GariDeal

Used car market prices in Spain: what a model and year is worth, by province, and cars for sale.

Hosted MCP server `https://garideal.com/mcp`, listed in the official MCP registry as `com.garideal/precios`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search used cars for sale in Spain** (`tools.precios_search_cars.search`): Used cars for sale at Spanish dealers right now, each with its price against the usual price of comparable cars (cheap, fair or expensive) and the page to see it. Turn the user's request into the filters: words for make, model, version or fuel go in query ("Toyota Corolla híbrido"), and price, year, mileage and province in their own fields. Results come cheapest against the market first unless sort says otherwise.
- **List makes and models** (`tools.precios_list_models.get`): The makes with a market price, or, given a make, its models, spelled as check_price expects them.
