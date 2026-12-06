# com.homevisto/mcp-server

Browse property verification missions. Connect with Scouts for GPS-verified tours.

Hosted MCP server `https://mcp.homevisto.com/mcp`, listed in the official MCP registry as `com.homevisto/mcp-server`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List Missions** (`tools.mcp_server_list_missions.get`): List property verification missions with optional filtering. Returns paginated results sorted by creation date (newest first). Use this to browse available missions on the HomeVisto platform.
- **Search Missions** (`tools.mcp_server_search_missions.search`): Search for missions by keyword. Searches across mission title, description, and property address fields. Useful for finding missions in specific locations or with specific requirements.
- **Get Mission Statistics** (`tools.mcp_server_get_mission_stats.get`): Get aggregate statistics about missions on the HomeVisto platform. Returns total counts, status breakdown, and average bounty information. Useful for understanding platform activity.
