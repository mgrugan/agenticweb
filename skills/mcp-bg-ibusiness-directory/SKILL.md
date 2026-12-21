# iBusiness.bg

Public Bulgarian business directory search with direct iBusiness.bg profile links.

Hosted MCP server `https://mcp.ibusiness.bg/mcp`, listed in the official MCP registry as `bg.ibusiness/directory`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **get_directory_info** (`search.directory_get_directory_info.get`): Return public information about the iBusiness.bg directory and integration status.
- **search_businesses** (`search.directory_search_businesses.search`): Search public iBusiness.bg company profiles. Use city as stored (e.g. Petrich or Sofia); without city use exact company name. With city, company is an optional substring. Only verified public profile names and links are returned. Coverage is bounded, not exhaustive.
