# CADRSizer MCP Server

Calculate exact AHAM AC-1 Smoke CADR for your room volume and ceiling height, then compare 5-year.

Hosted MCP server `https://cadrsizer.com/mcp`, listed in the official MCP registry as `com.cadrsizer/mcp`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **calculate_room_cadr** (`tools.mcp_calculate_room_cadr.get`): Calculate exact AHAM AC-1 minimum Smoke CADR (CFM) from room length, width, ceiling height, and filtration goal (allergies, smoke, pets, bedroom), and return the best-matched AHAM-verified purifier with 5-year filter TCO.
- **CADRSizer Overview & Reference Guides** (`tools.mcp_get_site_overview.get`): Return structured overview, primary interactive browser tool URL, and published reference guides for CADRSizer (cadrsizer.com). Read-only.
