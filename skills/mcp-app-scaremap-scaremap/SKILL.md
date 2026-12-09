# ScareMap

Find haunted houses, ghost tours and haunted places near you, with visitor ratings.

Hosted MCP server `https://www.scaremap.app/mcp`, listed in the official MCP registry as `app.scaremap/scaremap`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find haunts near a location** (`search.scaremap_scaremap_find_haunts.search`): Find haunted houses, haunt farms, ghost tours, horror escape rooms and haunted places within a radius of a latitude/longitude, nearest first. Call this when the user gives a place, address or coordinates and wants scary things to do nearby. Geocode a place name to lat/lng first; this tool does not search by name. Filter by category, by season, or by minimum visitor ratings. Unrated haunts (review_count 0) have null ratings and are left out when min_stars or min_scare is set. For a whole city or state use scaremap_find_haunts_in_city. For the full record and reviews of one result use scaremap_g
- **List haunt categories** (`search.scaremap_scaremap_categories.get`): List every haunt category with its display label and the number of public haunts in it. Call this first when the user asks what kinds of places ScareMap covers, or to get valid values for the category filter on the other tools. Takes no input.
