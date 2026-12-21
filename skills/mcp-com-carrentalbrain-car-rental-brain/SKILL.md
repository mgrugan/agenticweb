# Car Rental Brain

Live car-hire prices ranked by true total, plus deposits, debit cards, driver fees at 180+ airports.

Hosted MCP server `https://app.carrentalbrain.com/mcp`, listed in the official MCP registry as `com.carrentalbrain/car-rental-brain`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get capabilities** (`tools.car_rental_brain_get_capabilities.get`): What Car Rental Brain covers and how fresh its figures are. Only for questions about the service itself ('which countries do you cover?'): it is not needed before the other tools, which answer for any airport - live prices work wherever DiscoverCars has cars.
- **List airports** (`tools.car_rental_brain_list_airports.get`): Airports we measure, with the typical rental price per day. Filter by country. Use to find an airport id or to list what is covered in a country.
- **Compare airports** (`tools.car_rental_brain_compare_airports.get`): Which airport is cheaper or easier for car hire: ranks airports by real cost (car only / with a second driver / with full cover), typical deposit, debit-card friendliness or late desk hours, from our measured searches. For 'where in Spain is car hire cheapest in March?', 'fly into Faro or Lisbon?', 'which airport is best with a debit card?'.
