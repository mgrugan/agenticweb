# FlightFinder Aviation Safety Data

Aviation accident narratives from 128 official authorities, plus FAA wildlife, laser and drone data

Hosted MCP server `https://himaxym.com/mcp`, listed in the official MCP registry as `com.himaxym/flightfinder-aviation-safety`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search accidents** (`data.flightfinder_aviatio_search_accidents.search`): Search the merged aviation-accident corpus (130 sources, chiefly national investigation authorities; occurrence-level dedup). Filters: aircraft family slug (e.g. "boeing-737"), ISO alpha-2 country, occurrence type, operator substring, date range (from/to as YYYY-MM-DD), and fatal-only. Returns a page of occurrences with source-attribution links and a next_cursor for pagination.
- **List data sources** (`data.flightfinder_aviatio_list_sources.get`): List every data source in the corpus with its license, homepage, narrative count, and republication policy (full vs excerpt).
- **FAA wildlife strikes** (`data.flightfinder_aviatio_wildlife_strikes.get`): FAA National Wildlife Strike Database (US-government public domain). With no arguments: global totals, the full yearly series since 1990, and the leading airports, species and flight phases. Pass airport OR species for that breakdown. Slugs are lowercase and hyphenated (e.g. "kden", "mourning-dove").
- **FAA laser incidents** (`data.flightfinder_aviatio_laser_incidents.get`): FAA Reported Laser Incidents — lasers aimed at aircraft (US-government public domain). With no arguments: national totals, injuries and the yearly series. Pass state OR airport for that breakdown, as a lowercase hyphenated slug.
- **FAA drone sightings** (`data.flightfinder_aviatio_drone_sightings.get`): FAA UAS (drone) Sighting Reports filed by pilots and controllers (US-government public domain). With no arguments: national totals, the yearly series and the leading states and cities. Pass state for that breakdown, as a lowercase hyphenated slug.
