# Does It ARM

Check Apple Silicon compatibility for Mac apps, games, and Homebrew formulae.

Hosted MCP server `https://mcp.doesitarm.com/mcp`, listed in the official MCP registry as `com.doesitarm/mcp`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Apple Silicon Compatibility** (`tools.mcp_search_apps.search`): Find Does It ARM listings for a Mac app, game, or Homebrew formula by name, alias, or bundle ID. Returns ranked candidates with reported Apple Silicon status and listing links. Useful when the exact listing is unclear.
- **List Compatibility Categories** (`tools.mcp_list_categories.get`): Discover the categories available in the Does It ARM catalog. Returns each category’s slug, listing count, and page link, plus compatibility percentages across Mac apps, games, and formulae when available.
- **List Recent App Compatibility Updates** (`tools.mcp_recent_updates.get`): See the latest dated Mac app compatibility updates in the Does It ARM catalog. Returns Apple Silicon status and listing links, newest update first.
- **List Apple Silicon Mac Models** (`tools.mcp_list_devices.get`): Find the Apple Silicon Mac models covered by Does It ARM. Returns model names, chips, availability dates when present, and links to the device pages. The listing detail tool can read a selected device page.
