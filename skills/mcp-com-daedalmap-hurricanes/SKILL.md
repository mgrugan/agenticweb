# DaedalMap Hurricane and Tropical Cyclone Data

Global hurricane and tropical cyclone tracks from IBTrACS/NOAA, 1842-present. Wind and pressure.

Hosted MCP server `https://app.daedalmap.com/mcp/hurricanes?registry=mcpregistry`, listed in the official MCP registry as `com.daedalmap/hurricanes`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get Tool Help** (`data.hurricanes_get_tool_help.get`): Call with {} for a task overview, topic for a workflow, or tool_name for the exact contract of a tool on this endpoint.
- **List Published Packs or Geographies** (`data.hurricanes_get_catalog.get`): Use catalog='data' for pack IDs and current hosted_access by operation, or catalog='geometry' for family and scope IDs. Filter data by topic, country, loc_id, geographic_level, start, end or delivery. Example: country=USA, geographic_level=3, topic=population. Coverage describes candidates. The response includes a complete catalog download URL. Use get_pack for data or get_geography for geometry. Current catalog: The same geography tools work worldwide across 249 GLOBAL Admin 0 areas and 252 reference identifiers (3 historical entities have deferred geometry), reaching up to Admin 2. Where add
