# AlgoTrips

Plan priced day-by-day trips: flights, hotels, activities and transfers. Book on algotrips.com.

Hosted MCP server `https://api.algotrips.com/mcp`, listed in the official MCP registry as `com.algotrips/algotrips`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Destination facts** (`media.algotrips_destination_facts.get`): Facts about a travel destination (a city or region) from the AlgoTrips destination guides: country, a short overview, what the full guide covers, and links to the guide and to plan a trip there when available. No prices and no booking. If the place is not found, it names close matches to try instead.
