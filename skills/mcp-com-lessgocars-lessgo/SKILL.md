# LessGo

Compare live car rental quotes (price, deposit, excess, terms) and flight fares, plus travel guides.

Hosted MCP server `https://lessgocars.com/mcp`, listed in the official MCP registry as `com.lessgocars/lessgo`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find rental pickup locations** (`travel.lessgo_find_rental_locations.search`): Look up car rental pickup locations (airports, cities, stations) by name. Returns ids for search_car_rentals.
- **Search LessGo guides** (`travel.lessgo_search_site.search`): Search LessGo car rental guides and destination pages: deposits, insurance excess, airport pickup, fees, one-way rentals, young drivers and renting without a credit card.
