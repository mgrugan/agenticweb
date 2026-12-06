# OiAir activities

Find children's activities in Florianópolis, read published conditions and get request-form links.

Hosted MCP server `https://oiair.com.br/api/mcp`, listed in the official MCP registry as `br.com.oiair/marketplace`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **search_activities** (`search.marketplace_search_activities.search`): Search OiAir public activities using its current search API, ranking and filters. Age is inclusive; weekdays use Sunday=0 through Saturday=6, and any selected day may match. Age, day and time must match the same published group. Keep unresolved constraints and unknown availability; results do not confirm a place.
