# ABCDancer dance events

Social dance events (bachata, salsa, kizomba, zouk): search by city, date and style. Read-only.

Hosted MCP server `https://abcdancer.com/events/mcp`, listed in the official MCP registry as `com.abcdancer/events`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List cities with dance events** (`search.events_list_cities.get`): The cities that have upcoming dance events in the calendar, most events first, with the count of upcoming events and the link to each city's page. Also the known dance styles. Coverage: Amsterdam and the rest of the Netherlands first, then Spain (Madrid, Barcelona), Belgium, Germany, France, Portugal, Turkey and nearby festivals.
- **Upcoming dance events by date** (`search.events_upcoming.get`): Every listed event in a time window, in date and start-time order, optionally for one city, country, style or kind. Use it for "where can I dance tonight in Amsterdam?" or "what's on this weekend?". `when` is read in the local time of the city; "tonight" keeps showing the current night until 05:00. Default: the next 7 days. Each event comes with its `url` (the event's page on abcdancer.com) and, when there is one, `tickets`: a link that opens the organiser's ticket page.
