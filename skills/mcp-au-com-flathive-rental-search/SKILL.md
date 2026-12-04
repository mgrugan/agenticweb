# Flathive

Search rooms, share houses and flatmate listings in Australia, New Zealand, Canada and India.

Hosted MCP server `https://flathive.com.au/api/mcp`, listed in the official MCP registry as `au.com.flathive/rental-search`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Flathive Listings** (`search.rental_search_search_properties.search`): Search published Flathive room/property listings by location and filters. country_type is required — ask the user which country they're searching in, or infer it from a suburb/city they name, before calling this tool. Each result includes an approximate lat/lng for map display — it is deliberately jittered (~100m) for landlord privacy, never the exact address, so don't present it as the precise location; the exact address is only shared with the landlord's consent after contact.
