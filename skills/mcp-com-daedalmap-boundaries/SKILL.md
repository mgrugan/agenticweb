# DaedalMap Administrative Boundaries (loc_id to polygon)

Inspect loc_id boundaries, retrieve bounded shapes, and compare places and coverage.

Hosted MCP server `https://app.daedalmap.com/mcp/boundaries?registry=mcpregistry`, listed in the official MCP registry as `com.daedalmap/boundaries`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get Tool Help** (`tools.boundaries_get_tool_help.get`): Call with {} for a task overview, topic for a workflow, or tool_name for the exact contract of a tool on this endpoint.
- **List Published Packs or Geographies** (`tools.boundaries_get_catalog.get`): Use catalog='data' for pack IDs and current hosted_access by operation, or catalog='geometry' for family and scope IDs. Filter data by topic, country, loc_id, geographic_level, start, end or delivery. Example: country=USA, geographic_level=3, topic=population. Coverage describes candidates. The response includes a complete catalog download URL. Use get_pack for data or get_geography for geometry. Current catalog: The same geography tools work worldwide across 249 GLOBAL Admin 0 areas and 252 reference identifiers (3 historical entities have deferred geometry), reaching up to Admin 2. Where add
