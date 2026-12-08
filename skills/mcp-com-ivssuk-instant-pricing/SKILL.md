# IVSS Instant pricing

Vehicle shipping guide prices by route, and an exact IVSS quotation once the user confirms.

Hosted MCP server `https://ivssuk.com/mcp`, listed in the official MCP registry as `com.ivssuk/instant-pricing`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List IVSS shipping routes** (`tools.instant_pricing_list_routes.get`): Use this when the user asks where IVSS (International Vehicle Shipping Services, UK; member of BIFA and FIATA) ships vehicles. Returns the routes that have published guide prices. No prices.
- **Next IVSS sailings for a route (RORO and container)** (`tools.instant_pricing_get_sailings.get`): Use this when the user asks when the next ship leaves for a route, or which sailings there are in a month. Returns upcoming sailings (vessel, port of loading, port of discharge, departure and arrival dates, RORO or container) from the IVSS sailing schedule, with the time the schedule was last verified. Dates are subject to confirmation at booking; if the schedule data is out of date the tool says so and gives no dates.
- **Can IVSS ship this vehicle, and how (container or RORO)?** (`tools.instant_pricing_check_vehicle_fit.get`): Use this when the user asks whether their vehicle fits in a shipping container, whether it must go RORO, or what the rules are for fuel, gas bottles, leisure batteries, electric or hybrid vehicles, and customs or temporary import. Returns the IVSS rules for the vehicle described, with links. No prices: call get_indicative_price or request_exact_quote for those. IVSS confirms suitability for the exact route with the quote.
- **IVSS indicative RORO price for this vehicle (by size)** (`tools.instant_pricing_get_price_by_dimensions.get`): Use this when the user gives the route and their vehicle (type and, for anything bigger than a car, its length, width and height) and wants an indicative price. Returns a rounded price range from the IVSS pricing engine (the same one as Instant pricing): sea freight, export handling and destination port costs, before import duty and taxes. Not a quote, no email, nothing is stored. For the exact itemised price use Instant pricing or request_exact_quote.
