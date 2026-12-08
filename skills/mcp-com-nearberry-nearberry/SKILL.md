# Nearberry

Find local UK businesses by what they do and where: hours, hygiene ratings, links.

Hosted MCP server `https://nearberry.com/mcp`, listed in the official MCP registry as `com.nearberry/nearberry`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List categories** (`search.nearberry_list_categories.get`): The kinds of business Nearberry lists, by group, with their names. Use a name as `what` in search_businesses.
- **Find places** (`search.nearberry_find_places.search`): Look up UK towns, cities, villages, neighbourhoods and postcode districts by name, to use as `where` in search_businesses.
