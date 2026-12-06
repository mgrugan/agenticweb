# City by Month

Read-only city climate normals, daylight and month-by-month data. Every answer cites its page.

Hosted MCP server `https://mcp.citybymonth.com/`, listed in the official MCP registry as `com.citybymonth/citybymonth`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List cities** (`data.citybymonth_list_cities.get`): Every city in City by Month's data: slug, profile page, climate kind (station or model estimate).
- **Best time to visit (our rule)** (`data.citybymonth_best_time.get`): One city: months meeting City by Month's weather rule, near misses, other misses (what fails, by how much), the rule.
