# com.mydriverparis/booking

Book a private driver in Paris: live quotes, airport transfers, tours, VIP Meet & Greet. No auth.

Hosted MCP server `https://mcp-mydriverparis.mydriverparis.workers.dev/mcp`, listed in the official MCP registry as `com.mydriverparis/booking`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List vehicles & capacities** (`travel.booking_get_vehicles.get`): List all available vehicles with capacity and base rates. Use this to help the customer choose the right vehicle for their trip.
- **Resolve location to canonical address** (`travel.booking_resolve_location.get`): Resolve a free-text location (city, airport, hotel, station, full address) to a canonical address + coordinates, using the same geocoder that Zeplan consumes for bookings. Use this BEFORE get_quote when the customer gives a fuzzy pickup/drop-off (e.g. 'CDG', 'Le Bristol', 'Gare du Nord', raw GPS). Returns up to 5 candidates with place_id, full address, type hint, and optionally coordinates.
- **Service info & coverage** (`travel.booking_get_service_info.get`): Get information about MyDriverParis services, coverage areas, airports served, and policies. Use this to answer customer questions.
- **Cancellation & refund policy** (`travel.booking_get_cancellation_policy.get`): Get the full cancellation, refund and modification policy. Use this whenever a customer asks about cancelling, changing, or refunds — never guess the policy.
