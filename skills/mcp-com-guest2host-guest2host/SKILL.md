# Guest2Host

Vacation rentals you book direct with the owner: search by dates, check availability, ask owners.

Hosted MCP server `https://api.guest2host.com/mcp`, listed in the official MCP registry as `com.guest2host/guest2host`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search vacation rentals** (`media.guest2host_search_stays.search`): Find vacation rentals listed by their owners that are booked directly on the owner's own website (no platform fees). Filter by place, country, dates, guests, pets and nightly price. Stays are in the US and abroad; each price is in the owner's own currency (`currency`, ISO 4217) and is never converted. With checkIn and checkOut, only stays open for those dates are returned. Returns `total` (every match) and up to 50 stays per page with photo, price, owner-reported rating and booking link; when there are more, `nextOffset` says where the next page starts.
- **List destinations** (`media.guest2host_list_destinations.get`): The destinations Guest2Host has stays in, with how many stays each has.
