# Funciara.com

Prepare a Romanian land-registry extract order for a person to finish and pay on funciara.com.

Hosted MCP server `https://api.funciara.com/mcp`, listed in the official MCP registry as `com.funciara/mcp`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get service information** (`data.mcp_get_service_info.get`): Read the current price per document, the delivery term in working days, the counties that take paid orders now and whether the site is reservation-only. Call this first and again whenever you quote a price or term; do not use it to check one property.
- **List counties** (`data.mcp_list_counties.get`): List all Romanian counties (and Bucharest) with the ids the other tools accept. Use it to find a county id; to find a locality use search_localities.
