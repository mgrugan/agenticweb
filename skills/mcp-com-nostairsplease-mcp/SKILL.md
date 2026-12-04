# No Stairs Please

Live music venue directory with booking contacts, capacities, and tour routing across 50 states.

Hosted MCP server `https://nostairsplease.com/mcp`, listed in the official MCP registry as `com.nostairsplease/mcp`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Live Music Venues** (`media.mcp_search_venues.search`): Search live music venues across all 50 US states, Washington, DC, and British Columbia by keyword, state, regional drive-time area, town or multi-stop driving route corridor (stops, or near / to / within_miles), venue type, genre (free account or All Access), room capacity, usual music days, admission model / ticket price (All Access), or saved favorites. Returns each venue with room capacity, load-in/context signals, genres (account/pass), usual music days and ticket prices (All Access/revealed), and booking contacts (All Access/revealed), and renders the interactive No Stairs Please director
- **Get Account & Access Status** (`media.mcp_get_profile.get`): Return the current user account profile, access level (anonymous, account, or pass), All Access expiration date, remaining free venue reveals, and saved venues count.
