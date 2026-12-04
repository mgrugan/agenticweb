# GERDA German Election Data

Read-only German federal election results for municipalities, with harmonized geography.

Hosted MCP server `https://mcp.german-elections.com/mcp`, listed in the official MCP registry as `com.german-elections/gerda`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **list_datasets** (`data.gerda_list_datasets.get`): List GERDA datasets available through this server.
- **find_geographies** (`data.gerda_find_geographies.search`): Resolve a municipality name or AGS prefix to GERDA geographic identifiers.
