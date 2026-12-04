# SportPoint

Find sports coaches, clubs, venues and training sessions in Bulgaria, with prices in EUR.

Hosted MCP server `https://sportpoint.bg/mcp`, listed in the official MCP registry as `bg.sportpoint/sportpoint`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Coaches** (`search.sportpoint_search_coaches.search`): Search the sports coaches listed on SportPoint (Bulgaria). Filter by sport, city, age group or free text (coach name or sport). Returns ten coaches per page, each with a public profile url. Sport and city values are in Bulgarian; call list_sports_and_cities for the valid values.
- **Search Clubs And Places** (`search.sportpoint_search_clubs_and_places.search`): Search the sports clubs and the places (gyms, pools, halls, venues) published on SportPoint (Bulgaria) by name and city. type selects clubs, places or both. Each result has a public url; use get_club or get_place with its slug for details and the weekly schedule.
- **Find Sessions** (`search.sportpoint_find_sessions.search`): Find upcoming training sessions on SportPoint (Bulgaria). Filter by sport, city, date or day, time of day, age group, level and maximum price in EUR. Sessions open for online booking come first. Each session has its date and times on the Europe/Sofia wall clock, price in EUR, spots left (null = no limit), whether online booking is open, and a url where the user books it. Twenty per page.
- **List Sports And Cities** (`search.sportpoint_list_sports_and_cities.get`): List the sports and the cities that have coaches on SportPoint (Bulgaria). Names are in Bulgarian. Use these values for the sport and city filters of search_coaches and find_sessions.
