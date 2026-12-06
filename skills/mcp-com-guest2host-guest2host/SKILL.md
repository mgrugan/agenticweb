# Guest2Host

Vacation rentals you book direct with the owner: search by dates, check availability, ask owners.

Hosted MCP server `https://api.guest2host.com/mcp`, listed in the official MCP registry as `com.guest2host/guest2host`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search vacation rentals** (`media.guest2host_search_stays.search`): Find vacation rentals listed by their owners that are booked directly on the owner's own website (no platform fees). Filter by place, dates, guests, pets and nightly price. With checkIn and checkOut, only stays open for those dates are returned. Returns up to 25 stays with photo, price, owner-reported rating and booking link.
- **List destinations** (`media.guest2host_list_destinations.get`): The destinations Guest2Host has stays in, with how many stays each has.
