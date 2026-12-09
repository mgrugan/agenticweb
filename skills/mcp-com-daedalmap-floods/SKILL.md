# DaedalMap Flood Events

Global flood events and extent 1985-present from the Dartmouth Flood Observatory and GFD.

Hosted MCP server `https://app.daedalmap.com/mcp/floods`, listed in the official MCP registry as `com.daedalmap/floods`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List Published Packs or Geographies** (`tools.floods_get_catalog.get`): Choose data or geometry to list published pack IDs or family and scope IDs. The response includes a complete catalog download URL. Use get_pack for data or get_geography for geometry. Current catalog: The same geography tools work worldwide across a cataloged baseline of 252 geographic entities, reaching up to Admin 2. Where additional country releases are available, the same calls automatically return deeper administrative tiers or maintained reference families. Additional detail is currently available for Australia, Brazil, Canada, France, Germany, Mexico, United Kingdom, United States.
