# Spick Me — Swiss public transport

Swiss trains, trams, buses, boats: door-to-door journeys with pictures, boards, days out, reach maps

Hosted MCP server `https://spickme.ch/mcp`, listed in the official MCP registry as `ch.spickme/swiss-public-transport`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find a station, stop, address or place in Switzerland** (`tools.swiss_public_transpo_find_place.search`): Look up what a place name means in the Swiss public-transport network: stations and stops, street addresses, and named places (a university, a museum, a mountain), ranked best first, each with a stable place_id. Use it when the user names a place you are not sure of, when another tool answered that a name is ambiguous, or to get coordinates for a place. You do not need it before plan_journey or departures for ordinary names — those tools accept names directly and say how they read them. A station or stop in Switzerland carries a page_url: its page on spickme.ch, with its departures, its lines 
- **What changes at the December timetable change** (`tools.swiss_public_transpo_timetable_change.get`): List what changes in Swiss public transport at the timetable change in December, from a comparison of this year's published timetable with next year's: lines with more or fewer trips on a weekday, a Saturday or a Sunday, new and discontinued lines, stops added to or dropped from a line, first and last trips that move, direct connections between two stations that start or end or get quicker, stops that open, close or are renamed. Use it for "what changes at Olten in December", "will the S24 still run next year", "what is new in canton Bern from 13 December", "does my bus 31 get more trips". For
