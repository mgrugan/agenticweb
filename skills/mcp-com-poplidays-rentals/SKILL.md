# Poplidays

Holiday rentals: search, prices for given dates and booking links.

Hosted MCP server `https://mcp.poplidays.com/mcp`, listed in the official MCP registry as `com.poplidays/rentals`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find destinations** (`search.rentals_find_destinations.search`): Use this when the traveller names a place (town, resort, region, country) to get the destination_id that search_rentals, last_minute_deals and get_destination_guide need. It matches place names of this website's catalogue: a descriptive area such as "Atlantic coast" is not a place, so try the regions it covers (Vendée, Pays Basque, Bretagne…). Returns up to 20 destinations with type, path, number of rentals, from-price per week, guest rating and page URL.
- **Show when a rental is free** (`search.rentals_get_availability.get`): Use this when the traveller asks which dates are free in one rental. Lists the bookable stays (arrival, departure, nights) between two dates at most 92 days apart, without prices: up to 60 stays, with stays_total giving the full count. Price them with get_quote or find_cheapest_stay.
- **Last-minute deals** (`search.rentals_last_minute_deals.get`): Use this when the traveller wants a discounted rental for next week: lists rentals on offer for a one-week stay starting next Saturday, anywhere, in one destination or by theme (sea, mountain, countryside, city), with the price of the week, the price before discount, a photo and a booking link. For other dates, use search_rentals.
- **Destination guide** (`search.rentals_get_destination_guide.get`): Use this when the traveller asks about a destination itself (when to go, what to do, getting there) rather than about a rental. Returns the Poplidays guide when one is written in that language (overview and FAQ, as plain text) and the destination page link; guide is null when there is none.
