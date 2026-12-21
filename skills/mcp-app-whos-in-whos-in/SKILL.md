# Who's In

Search events, check RSVP availability, and read studio timetables and club plans on Who's In.

Hosted MCP server `https://whos-in.app/mcp`, listed in the official MCP registry as `app.whos-in/whos-in`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search events** (`search.whos_in_search_events.search`): Upcoming public events on Who's In whose title or description contains the query, optionally narrowed by category, location, and date range (from/to). Returns each event's title, start, place and the page link to RSVP.
- **Get popular events** (`search.whos_in_get_popular_events.get`): Browse upcoming public events on Who's In sorted by confirmed attendance (highest first), optionally narrowed by category and location.
- **List event categories** (`search.whos_in_list_categories.get`): List every public event category on Who's In with its canonical value and display label. Use the value field to filter search_events or get_popular_events.
