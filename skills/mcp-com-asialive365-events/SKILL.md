# AsiaLive365

Read-only listings of upcoming concerts, festivals and live events across Asia.

Hosted MCP server `https://asialive365.com/mcp`, listed in the official MCP registry as `com.asialive365/events`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search upcoming events** (`tools.events_search_events.search`): Search upcoming concerts, festivals and other live events in Asia. All filters are optional and combine with AND. Results are in date order. Upcoming means today or later in Bangkok time (UTC+7). Each date of a multi-date run is a separate event.
- **Get events this week** (`tools.events_get_this_week.get`): List events from Monday to Sunday of the current week in Bangkok time (UTC+7), including days of the week that have already passed. Can be narrowed to a city or country. Returns up to 50 events.
- **List cities with events** (`tools.events_list_cities.get`): List cities that have upcoming events, with the country, the number of upcoming events and the city page address. The address is null when a city has no page. One city page can cover several nearby cities.
