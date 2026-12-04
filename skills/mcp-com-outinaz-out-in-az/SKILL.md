# Out in AZ outdoor conditions

Live southern Arizona conditions: heat, alerts, closures, creeks and lakes.

Hosted MCP server `https://outinaz.com/mcp`, listed in the official MCP registry as `com.outinaz/out-in-az`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Regional conditions** (`tools.out_in_az_get_regional_conditions.get`): Current regional conditions verdict and summary, plus the cached Sunset Score and tomorrow's forecast from the same snapshot, using the same rules and sources as the Out in AZ pages.
- **List spots** (`tools.out_in_az_list_spots.get`): List tracked outdoor spots and the current conditions verdict for each. Filter by activity or kind.
- **List activities** (`tools.out_in_az_list_activities.get`): List tracked outdoor activities and how many spots sit in each conditions rating.
