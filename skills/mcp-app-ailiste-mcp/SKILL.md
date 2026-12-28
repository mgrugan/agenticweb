# ailiste - new builds in Cyprus

Cyprus new builds: buildings, dated site photos and stages, developers and district asking prices.

Hosted MCP server `https://mcp.ailiste.app/`, listed in the official MCP registry as `app.ailiste/mcp`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search by name** (`tools.mcp_search.search`): Find buildings, developers, districts and cities of Cyprus on ailiste by name, in any language (English, Greek, Russian, Hebrew, German, Ukrainian, Chinese); a typo is forgiven. At most 8 matches, best first, each with its ailiste page. `lang` is the language of the names and links given back.
- **Find new buildings** (`tools.mcp_find_buildings.search`): List new-build projects in Cyprus that match every filter given, 10 at a time (pass `offset` to go on). `city`, `district` and `developer` take a name in any language or an ailiste id; a district includes its quarters. `lat` and `lon` keep the buildings within `within_m` metres of a point, the nearest first, each with its `distance_m`. `bedrooms` keeps buildings that have homes of that size (0 = studio). `stage`: plot, groundworks, frame, closed (walls and windows in), finished, lived_in, stalled - or under_construction, or ready. `delivered_by` is a year. `seen_by_us` keeps the buildings our 
