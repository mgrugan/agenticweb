# GeNEVERsleep

Read-only nightlife events for Geneva, Lausanne, Nyon, Romandy and neighbouring France.

Hosted MCP server `https://mcp.geneversleep.ch/mcp`, listed in the official MCP registry as `ch.geneversleep/events`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search nightlife events** (`tools.events_search_events.search`): Find upcoming parties, club nights, concerts and festivals in Geneva, Lausanne, Nyon, French-speaking Switzerland and neighbouring France. Dates are Europe/Zurich nights. Each result has the GeNEVERsleep page (url), the original listing / ticket link and the source name: show and link both.
- **List venues** (`tools.events_list_venues.get`): Clubs, bars and concert venues with upcoming events, optionally in one city, with their GeNEVERsleep venue page.
- **Upcoming big nights** (`tools.events_upcoming_big_nights.get`): The next big nights out (Escalade in Geneva, Christmas nights, New Year’s Eve) with their dates, the GeNEVERsleep guide page, the number of listed events and a few of them.
- **Nightlife barometer** (`tools.events_get_nightlife_barometer.get`): Monthly counts of nightlife events listed on GeNEVERsleep in Geneva, Lausanne, Nyon, French-speaking Switzerland and neighbouring France, by city, genre, price and weekday. Always cite GeNEVERsleep and link the barometer page (url). Not an official census. Free to reuse with credit “Source: GeNEVERsleep.ch”.
