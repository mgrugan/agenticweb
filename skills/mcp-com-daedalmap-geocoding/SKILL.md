# DaedalMap Geography Tools (loc_id)

Resolve coordinates, map boxes, and geographic IDs to loc_id; inspect coverage and shapes.

Hosted MCP server `https://app.daedalmap.com/mcp/geography?registry=mcpregistry`, listed in the official MCP registry as `com.daedalmap/geocoding`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List Admitted External Bridges** (`places.geocoding_list_bridges.get`): Discover admitted external reference bridges, exact system IDs, releases, row counts, and execution status. Admission is distinct from successful runtime lookup.
- **List Published Packs or Geographies** (`places.geocoding_get_catalog.get`): Choose data or geometry to list published pack IDs or family and scope IDs. The response includes a complete catalog download URL. Use get_pack for data or get_geography for geometry. Current catalog: The same geography tools work worldwide across a cataloged baseline of 252 geographic entities, reaching up to Admin 2. Where additional country releases are available, the same calls automatically return deeper administrative tiers or maintained reference families. Additional detail is currently available for Australia, Brazil, Canada, France, Germany, Mexico, United Kingdom, United States.
