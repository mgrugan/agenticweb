# Croatia Connect

Private transfers and day trips from Zagreb: fixed prices per van, routes, fleet, booking requests.

Hosted MCP server `https://croatia-connect.com/mcp`, listed in the official MCP registry as `com.croatia-connect/croatia-connect`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Business info** (`tools.croatia_connect_get_business_info.get`): Phone, WhatsApp, operator, booking page and terms.
- **Services** (`tools.croatia_connect_list_services.get`): Services with short descriptions and page links. Optional query, e.g. 'airport', 'Plitvice', 'taxi'.
- **Fleet** (`tools.croatia_connect_list_fleet.get`): Vehicle classes with passenger and bag capacity. Optional passengers: returns only the classes that fit.
- **Regions** (`tools.croatia_connect_get_region.get`): Regions of Croatia with places and travel tips. Optional name of a region or place, e.g. 'Istria', 'Plitvice', 'Split'.
- **Prices** (`tools.croatia_connect_get_prices.get`): Current fixed prices in EUR (VAT included) for transfer routes (per vehicle, up to 7 people) and tours (per person or per vehicle). Other routes on request.
- **Official price list** (`tools.croatia_connect_get_price_list.get`): Official price list of every published transfer and tour: current price and base price in EUR (VAT included), publication number and date, and links to the same list as CSV and XML (Croatian, updated with every price change).
