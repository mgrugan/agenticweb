# LessGo

Compare live car rental quotes (price, deposit, excess, terms) and flight fares, plus travel guides.

Hosted MCP server `https://lessgocars.com/mcp`, listed in the official MCP registry as `com.lessgocars/lessgo`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find rental pickup locations** (`travel.lessgo_find_rental_locations.search`): Look up car rental pickup locations (airports, cities, stations) by name. Returns ids for search_car_rentals.
- **Search LessGo guides** (`travel.lessgo_search_site.search`): Search LessGo guides, flight route pages and destination pages about car rental (deposits, insurance, airport pickup, fees, one-way rentals) and flights (airports, baggage, delays, refunds, self-transfers).
