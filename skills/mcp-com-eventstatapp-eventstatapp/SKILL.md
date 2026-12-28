# Eventstatapp

Live race-day status from Eventstatapp: find events, current status, race schedules and updates.

Hosted MCP server `https://eventstatapp.com/api/mcp`, listed in the official MCP registry as `com.eventstatapp/eventstatapp`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List upcoming events** (`search.eventstatapp_list_events.get`): Lists upcoming and ongoing events with live status pages on Eventstatapp, soonest first. Optionally search by name or location words and limit to a date range. Returns each event's slug, dates, location, current status and links.
- **How Eventstatapp works and what it costs** (`search.eventstatapp_how_it_works.get`): What Eventstatapp is, what it costs and how an organizer sets up an event status page. Use when someone asks about using Eventstatapp for their own event. Prices come from the live price settings.
