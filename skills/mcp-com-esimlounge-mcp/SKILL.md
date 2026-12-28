# eSIM Lounge

Travel eSIM catalog, multi-stop trip planner, carrier roaming calculator, and phone check.

Hosted MCP server `https://esimlounge.com/shop/mcp`, listed in the official MCP registry as `com.esimlounge/mcp`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find a destination** (`travel.mcp_find_destination.search`): Find the destinations we sell eSIMs for that match a place: a country, a city, an island or a region ("Japan", "Bali", "Europe"). Returns each match's destination id for list_plans and its page; prices come from list_plans. A country we sell only in a regional bundle returns that bundle, with covers set to the country.
