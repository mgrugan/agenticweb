# Parky — Park Planning

Live Disney and Universal waits, Lightning Lane, best times, ride facts and crowds from Parky.

Hosted MCP server `https://mcp.parkypass.com/mcp`, listed in the official MCP registry as `com.parkypass/parky`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find a Disney or Universal ride** (`tools.parky_parky_find_experience.search`): Use this when a visitor names or describes a ride and you need its Parky ID, or to check which parks Parky covers. Park tools take a park name directly, so skip this for them. Searches only parks in Parky's current Disney and Universal release scope. It does not retrieve current wait times.
- **Get Disney bus times** (`tools.parky_parky_get_bus_times.get`): Use this when a visitor asks when the next Walt Disney World bus leaves a resort or stop for a park or Disney Springs. Pass a stop name or ID; without one, it lists the stops. Predictions come from Disney's own bus tracking.
- **List Disney and Universal parks** (`tools.parky_parky_list_parks.get`): Use this when you need every park Parky supports, with its key, time zone and Parky page.
- **List Disney and Universal resorts** (`tools.parky_parky_list_resorts.get`): Use this when you need every resort Parky supports, with its key, time zone and parks.
