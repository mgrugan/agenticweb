# Global TripX

Travel answers from Global TripX: entry checks for 199 countries, weather, packing, safety.

Hosted MCP server `https://globaltripx.com/mcp`, listed in the official MCP registry as `com.globaltripx/tripx`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Global TripX guides** (`travel.tripx_search_tripx_guides.search`): Search Global TripX travel guides and tools (destination hubs, trip checklists, weather by month, safety numbers, food, holiday planner, airport tips). Returns titles, one-line summaries and links.
- **Before-you-fly check for a country** (`travel.tripx_country_entry_check.get`): Get the Global TripX before-departure page for a country (entry/visa notes, travel advisories, health notes from Korean public data). Give a country name in any language.
- **Find Global TripX travel picks** (`travel.tripx_find_tripx_picks.search`): Find stays, tours, package tours, car rentals, eSIM/Wi-Fi and travel goods picked by Global TripX editors, filtered by type, destination and what the traveller needs (e.g. "pool resort Busan for a couple", "Japan eSIM", "carry-on suitcase"). Returns short descriptions and Global TripX page links where the traveller sees the name, seller and booking button. No prices; affiliate pages.
