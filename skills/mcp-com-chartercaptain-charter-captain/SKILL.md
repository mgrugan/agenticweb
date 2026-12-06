# Charter Captain

Discover Lake Michigan charter captains & boats, check availability, get quotes, and book.

Hosted MCP server `https://api.chartercaptain.com/mcp/mcp`, listed in the official MCP registry as `com.chartercaptain/charter-captain`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Ping** (`media.charter_captain_ping.get`): Health check
- **Search Captains** (`media.charter_captain_search_captains.search`): Search bookable charter captains, optionally filtered by harbor, with sorting and pagination. Returns a paginated list with starting price and rating.
- **Search Boats** (`media.charter_captain_search_boats.search`): Search listed boats, optionally filtered by harbor, type, minimum capacity, and max hourly price, with sorting and pagination.
- **List Harbors** (`media.charter_captain_list_harbors.get`): List active harbors, each with a count of active captains and listed boats operating there.
