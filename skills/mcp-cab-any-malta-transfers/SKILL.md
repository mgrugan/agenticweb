# any.cab

Fixed-price taxis and private transfers anywhere in Malta, 24/7: prices, quotes and bookings.

Hosted MCP server `https://any.cab/mcp`, listed in the official MCP registry as `cab.any/malta-transfers`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Rate card** (`shopping.malta_transfers_get_rates.get`): Per-km rate card for each vehicle on a date (EUR): base_cost, per_km, max_pax and luggage. price = base_cost + driving distance in km × per_km, minimum €20.00 per trip. Indicative only: an exact, bookable price depends on the driving distance of the trip.
- **Find a place in Malta** (`shopping.malta_transfers_search_locations.search`): Search hotels, addresses, towns and landmarks in Malta (Gozo and Comino are not served yet). Returns places with name, address and coordinates, in the same format a quote accepts for its from and to.
