# com.eventcompletion/events

Search source-verified events (sports, festivals, school holidays) and create progress pages.

Hosted MCP server `https://eventcompletion.com/mcp`, listed in the official MCP registry as `com.eventcompletion/events`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search events** (`search.events_search_events.search`): Search EventCompletion's curated events by words in the name or description (every word must match, any order), optionally filtered by status, category and language. Returns dates, progress, location and the page URL.
- **Upcoming events** (`search.events_upcoming_events.get`): Events that start soonest (curated catalogue). Use it for "what is coming up?" questions.
