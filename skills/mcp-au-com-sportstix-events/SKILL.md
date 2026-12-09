# SportsTix – sport events and tickets in Australia

Games and sport events on sale in Australia (AFL, NRL, cricket, tennis and more) and where to buy.

Hosted MCP server `https://sportstix.com.au/hs/serverless/mcp?brand=sportstix`, listed in the official MCP registry as `au.com.sportstix/events`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search sport events on SportsTix** (`tools.events_search_events.search`): Search games and sport events in Australia listed on SportsTix (AFL, NRL, rugby, football, cricket, basketball, netball, tennis, golf, fight sports, motor sport, horse racing and more) by team, event or venue, sport, state and dates. Returns each event's name, sport, venue, city, state, dates and its SportsTix page URL, which links to the official ticket seller, with what each result is based on and when SportsTix last refreshed it. With no filters it returns what is coming up, soonest first.
