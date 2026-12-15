# Below Dive Sites

Read-only scuba dive site search, details, water temperature normals, and destinations from Below.

Hosted MCP server `https://mcp.below.app/mcp`, listed in the official MCP registry as `app.below/dive-sites`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Dive Sites** (`search.dive_sites_search_dive_sites.search`): Search the Below dive site catalog by place or site name, with optional site type, maximum depth (metres), and entry filters. Returns up to 10 read-only site summaries with canonical below.app links. Informational only — not for dive planning.
- **Nearby Dive Sites** (`search.dive_sites_nearby_dive_sites.get`): Find dive sites within a radius (up to 100 km) of a latitude and longitude coordinate. Returns up to 10 read-only site summaries sorted by distance with canonical below.app links. Informational only — not for dive planning.
