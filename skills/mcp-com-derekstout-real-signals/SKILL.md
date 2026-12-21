# Real Signals (Austin real estate)

Read-only Austin neighborhood guides, field notes, ZIP market counts and search links. No listings.

Hosted MCP server `https://derekstout.com/api/mcp`, listed in the official MCP registry as `com.derekstout/real-signals`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **list_guides** (`search.real_signals_list_guides.get`): List neighborhood and town guides with slug, tier, ZIP, and URL.
- **list_notes** (`search.real_signals_list_notes.get`): List published field notes.
- **find_homes_link** (`search.real_signals_find_homes_link.search`): Build a derekstout.com search link from an optional Austin area, price, beds, and baths. Does not return listing rows.
