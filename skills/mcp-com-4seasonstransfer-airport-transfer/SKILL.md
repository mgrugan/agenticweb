# 4 Seasons Transfer

Private airport transfers in Türkiye: search hotels, get fixed prices, book with confirmation.

Hosted MCP server `https://api.4seasonstransfer.com/api/mcp`, listed in the official MCP registry as `com.4seasonstransfer/airport-transfer`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search hotels, airports and areas** (`travel.airport_transfer_search_places.search`): Find pickup / drop-off places served by 4 Seasons Transfer: airports (by name or IATA code like AYT), 1,300+ hotels and resort areas in Türkiye. Returns place_id values for the pickup and drop-off. Hotel names as written by the user match best; when a hotel is not listed, a town or area name (e.g. Belek, Side, Kemer, Lara, Alanya) usually matches.
- **List vehicle categories** (`travel.airport_transfer_list_vehicles.get`): List vehicle categories with passenger and suitcase capacity and photo. Prices depend on route and date and are not included here.
- **Payment, cancellation and service policy** (`travel.airport_transfer_get_booking_policy.get`): Payment (cash to the driver, or card via a secure payment link our team sends; nothing is charged in the assistant), free cancellation (until 24 h before pickup), changes (until 3 h), child seat rules, meeting procedure, minimum notice and contact details.
