# weekendflights

Weekend flight price calendar: the cheapest round trip for every weekend of the next 12 months.

Hosted MCP server `https://weekendflights.app/mcp`, listed in the official MCP registry as `app.weekendflights/weekendflights`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List departure airports with a cached weekend calendar** (`travel.weekendflights_list_origins.get`): Returns the departure airports (IATA) that have at least one priced weekend calendar, with the count of priced destinations per origin.
