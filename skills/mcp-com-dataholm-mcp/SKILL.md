# Dataholm

Read-only ranking of agent-related npm packages by weekly downloads.

Hosted MCP server `https://dataholm.com/mcp`, listed in the official MCP registry as `com.dataholm/mcp`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Top packages** (`tools.mcp_top_packages.get`): Returns the ranked list of packages for the current week, optionally limited to one category. Dataholm ranks agent-related npm packages by weekly downloads from the public npm downloads API. The index is 25,439 packages found by keyword search on the npm registry, not all of npm, and the ranking covers the top 100. Data refreshes nightly. Each item has rank, weekly downloads, week-over-week change, category, readiness signals and a Dataholm URL.
- **Search packages** (`tools.mcp_search_packages.search`): Finds ranked packages whose name, description or keywords contain the query (case-insensitive), ordered by rank. Dataholm ranks agent-related npm packages by weekly downloads from the public npm downloads API. The index is 25,439 packages found by keyword search on the npm registry, not all of npm, and the ranking covers the top 100. Data refreshes nightly. Packages outside the top 100 are not searchable here.
- **List categories** (`tools.mcp_list_categories.get`): Lists the package categories in the current ranking with the number of ranked packages in each, the top package, and a Dataholm URL. Dataholm ranks agent-related npm packages by weekly downloads from the public npm downloads API. The index is 25,439 packages found by keyword search on the npm registry, not all of npm, and the ranking covers the top 100. Data refreshes nightly.
