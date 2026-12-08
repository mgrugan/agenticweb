# Events.Aero

Find aviation events: airshows, fly-ins, workshops and club meets. Public and read-only.

Hosted MCP server `https://events.aero/mcp/events`, listed in the official MCP registry as `aero.events/events`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search events** (`search.events_search_events.search`): Search upcoming public aviation events on Events.Aero (airshows, fly-ins, workshops and more). Filter by free text, event type, country, date range, distance from a point, free entry or online events. Results are ordered by start date, or by distance when latitude and longitude are given, one page at a time. Every result includes the public event page URL: send people there to book or RSVP.
- **Featured events** (`search.events_featured_events.get`): The events Events.Aero is featuring right now, the same selection as the lead row of the home page, optionally for one country. Each includes its public event page URL.
- **List event types** (`search.events_list_event_types.get`): The kinds of aviation event on Events.Aero (airshow, fly-in, workshop and so on), with the value to pass to search-events and the public page that lists each type in a country.
- **List countries** (`search.events_list_countries.get`): The countries Events.Aero lists events in, with the code to pass to other tools and each country's public home and events pages.
