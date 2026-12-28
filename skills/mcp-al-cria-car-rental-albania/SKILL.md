# Cria.al

Search and compare rental cars across Albania: live prices, availability, terms and booking links.

Hosted MCP server `https://cria.al/mcp`, listed in the official MCP registry as `al.cria/car-rental-albania`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List car brands and models** (`search.car_rental_albania_list_car_models.get`): Use this when the traveller asks whether cria.al has a brand or model, or which cars it has, and has not given dates yet ("do you have an Audi Q2?", "which BMWs do you rent?"), or to find the right spelling of a name that search_cars did not match. Returns the brands of the cars listed on cria.al, with the number of cars and a link to their list; with brands or models it also returns the models, with how many cars there are, their manufacture years, gearboxes and categories. It checks no dates and gives no prices: a listed car may already be taken for the traveller's dates. When the traveller 
