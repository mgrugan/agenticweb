# Car Rental Brain

Live car-hire prices ranked by true total, plus deposits, debit cards, driver fees at 180+ airports.

Hosted MCP server `https://app.carrentalbrain.com/mcp`, listed in the official MCP registry as `com.carrentalbrain/car-rental-brain`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get capabilities** (`tools.car_rental_brain_get_capabilities.get`): What Car Rental Brain measures, how fresh it is, and which airports/countries are covered. Use first when unsure whether a place is covered.
- **List airports** (`tools.car_rental_brain_list_airports.get`): Airports we measure, with the typical rental price per day. Filter by country. Use to find an airport id or to list what is covered in a country.
- **Compare airports** (`tools.car_rental_brain_compare_airports.get`): Rank airports by real cost (car only / with driver / with cover), typical deposit, debit-card friendliness or late desk hours. Use for 'where in Spain is car hire cheapest in March?' or 'which airport is best for a debit card?'
