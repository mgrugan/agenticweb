# Padel Stay Guide

Hotels and resorts with padel courts: search, padel details, booking links, best months.

Hosted MCP server `https://padelstayguide.com/mcp/`, listed in the official MCP registry as `com.padelstayguide/padel-hotels`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search hotels with padel courts** (`search.padel_hotels_search_padel_hotels.search`): Searches hotels and resorts with padel courts by place, number of courts, court type, coaching, guest access and more. Use it when someone wants somewhere to stay and play padel. Filters match stated facts: a hotel matches a filter when a source we read states that fact. Returns the number of matches, the top hotels with links, and a link to the full list on the site.
- **List padel destinations** (`search.padel_hotels_list_padel_destinations.get`): Lists the countries this site covers with the number of padel hotels in each, or the regions of one country. Use it to see where hotels with padel courts are listed, or to check a place name before searching. The names it returns work as country and region in search_padel_hotels.
