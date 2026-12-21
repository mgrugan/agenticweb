# DaedalMap Geography Tools (loc_id)

Resolve coordinates, map boxes, and geographic IDs to loc_id; inspect coverage and shapes.

Hosted MCP server `https://app.daedalmap.com/mcp/geography?registry=mcpregistry`, listed in the official MCP registry as `com.daedalmap/geocoding`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get Tool Help** (`places.geocoding_get_tool_help.get`): Call with {} for a task overview, topic for a workflow, or tool_name for the exact contract of a tool on this endpoint.
- **List Identity and Index Bridges** (`places.geocoding_list_bridges.get`): Discover Identity Bridges for query_bridge and Index Bridges for get_pack and get_data. Use type remote_data for indexes. Check execution_type for remote_fetch, file_index or cell_index. Omit type to list both.
- **List Published Packs or Geographies** (`places.geocoding_get_catalog.get`): Use catalog='data' for pack IDs and current hosted_access by operation, or catalog='geometry' for family and scope IDs. Filter data by topic, country, loc_id, geographic_level, start, end or delivery. Example: country=USA, geographic_level=3, topic=population. Coverage describes candidates. The response includes a complete catalog download URL. Use get_pack for data or get_geography for geometry. Current catalog: The same geography tools work worldwide across 249 GLOBAL Admin 0 areas and 252 reference identifiers (3 historical entities have deferred geometry), reaching up to Admin 2. Where add
