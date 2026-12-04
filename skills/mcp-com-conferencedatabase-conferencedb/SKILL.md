# ConferenceDB

Which companies sponsor and exhibit at conferences, with dates and published sponsor packages.

Hosted MCP server `https://conferencedatabase.com/api/mcp`, listed in the official MCP registry as `com.conferencedatabase/conferencedb`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search conferences** (`tools.conferencedb_search_conferences.search`): Use this to find conferences and trade shows by topic, place, year or month, for example fintech conferences in 2027 or events in Las Vegas in March. Returns matching events, largest company lists first, with dates, city and country, the event's own website, how many sponsors and exhibitors are listed, and the conferencedatabase.com page for each. With no year or month it returns upcoming events only.
- **Find sponsors for an event** (`tools.conferencedb_find_sponsors_for_event.search`): Use this when someone organizing a conference, trade show or event wants companies that might sponsor or exhibit at it. Takes their event (a name or website, if it is in the database) and/or a topic and a place. Returns the companies listed at the most similar conferences, with how many of those conferences each was at, how many as a sponsor or partner, and a few of the events, plus the conferences compared. Company-level only.
