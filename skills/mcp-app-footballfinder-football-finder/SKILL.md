# Football Finder

Find football matches worldwide, with grounds, transport, ticket prices and trips around matches.

Hosted MCP server `https://mcp.footballfinder.app/mcp`, listed in the official MCP registry as `app.footballfinder/football-finder`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find teams, competitions, places and grounds** (`search.football_finder_resolve_entities.get`): Looks up teams, competitions, countries, cities and stadiums by English name and returns their Football Finder ids, which the other tools take. Use it first whenever the user names a team, competition or place. Names with no match are listed as unresolved, with the closest name held when there is one. Names that fit several entries, such as smaller clubs that share a name in different countries, are listed as ambiguous with each option and its country; well-known clubs and competitions resolve directly.
- **Plan a football trip** (`search.football_finder_find_trip_windows.search`): Finds runs of days for seeing several matches, scored by the matches a visitor could attend. Use it for trip planning, such as a few days in a city or when to travel to see a team. Accepts a city slug, team or competition ids, a date range and a trip length; with no filters it returns the top trips anywhere.
