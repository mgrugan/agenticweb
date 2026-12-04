# Lane Cost freight rates

US truckload rate estimates for any lane, 8 truck types, with history since 2003. No key needed.

Hosted MCP server `https://lanecost.com/mcp`, listed in the official MCP registry as `com.lanecost/freight-rates`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **National truckload rates** (`tools.freight_rates_get_national_rates.get`): This month's US national average truckload rate per mile for every truck type, on a 750-mile haul, with 1, 3 and 12-month changes and the 52-week high and low.
- **Rate history for a truck type** (`tools.freight_rates_get_rate_history.get`): Rate per mile for one truck type and its monthly history: national, or for freight leaving or entering one state. Per-mile rates are for a 750-mile haul.
- **Truckload rates by state** (`tools.freight_rates_get_state_rates.get`): Outbound and inbound rate per mile for every lower-48 state and DC, for one truck type, with each state's outbound rate against the national average.
- **Truck types** (`tools.freight_rates_list_equipment.get`): The truck types Lane Cost prices, with deck size, capacity, pallet count and typical freight. Use it to pick the right truck for a load.
- **Diesel price** (`tools.freight_rates_get_diesel_price.get`): The US average on-highway diesel price per gallon (EIA): the latest week and recent months. It is the fuel input to every estimate.
- **US and regional fuel prices** (`tools.freight_rates_get_fuel_prices.get`): This week's average retail price per gallon of diesel, regular, midgrade and premium gasoline for the US and its seven EIA regions, with weekly and yearly changes. From EIA's Monday survey.
