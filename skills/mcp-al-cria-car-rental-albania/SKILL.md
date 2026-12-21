# Cria.al

Search and compare rental cars across Albania: live prices, availability, terms and booking links.

Hosted MCP server `https://cria.al/mcp`, listed in the official MCP registry as `al.cria/car-rental-albania`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List pickup and return locations** (`search.car_rental_albania_list_locations.get`): Use this to turn a place the traveller names (an airport, a city, a beach town) into the location code that search_cars and check_availability take, or when the traveller asks where in Albania cars can be picked up. Returns every location where at least one car on cria.al can be picked up, with its code, its name, whether it is an airport, how many cars serve it and a link to its car list. If the place the traveller named is not listed, suggest the nearest listed location and confirm it with them before searching.
