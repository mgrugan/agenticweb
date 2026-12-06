# OkeyStay

Search holiday rentals by town and dates, with total prices, and get a ready-made booking link.

Hosted MCP server `https://okeystay.com/mcp`, listed in the official MCP registry as `com.okeystay/okeystay`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search holiday rentals** (`search.okeystay_search_stays.search`): Search holiday rentals. Every listing shows its registration number where the law requires one, its real town worked out from the map coordinates, and measured distances to the beach and the airport. Filter by town, dates and guests. With checkIn and checkOut, each result includes the total price of the stay (cleaning included); without dates, the lowest nightly price of the next 60 days. Call it without a place to see which destinations exist.
