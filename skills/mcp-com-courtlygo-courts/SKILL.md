# CourtlyGo

Tennis, pickleball and padel courts from OpenStreetMap: surface, lighting, access, fee. Read-only.

Hosted MCP server `https://courtlygo.com/mcp`, listed in the official MCP registry as `com.courtlygo/courts`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List coverage** (`tools.courts_list_coverage.get`): List the covered cities and metro areas with the number of venues in each, grouped by country. It does not list courts: to find courts, call search_courts with city=<a name from this list>. Pass 'country' (e.g. 'Spain') to list one country; 'detail'=true adds per-city counts by sport (larger answer). The counts are mapped venues, not a quality measure.
