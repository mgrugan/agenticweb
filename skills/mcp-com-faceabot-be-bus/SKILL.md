# Faceabot Belgian buses (TEC)

Belgian TEC buses (Wallonia): stops, next departures, direct bus options. Free, no key.

Hosted MCP server `https://bus.faceabot.com/mcp`, listed in the official MCP registry as `com.faceabot/be-bus`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **TEC bus (Belgium): find a stop** (`tools.be_bus_be_bus_find_stop.search`): Find TEC bus stops in Wallonia (Belgium) by name or town, e.g. 'Marbais Maison Communale', 'Nivelles Gare', 'Charleroi Sud'. Returns stop ids, exact names (quays), position and the bus lines serving each stop. Use before departures/connection when a name is ambiguous. Official TEC timetable data (CC0).
- **TEC bus (Belgium): next departures** (`tools.be_bus_be_bus_departures.get`): Scheduled departures of TEC buses (Wallonia, Belgium) from a stop, for a given date and time (Brussels time; default: now). Filter by line and by destination. Planned official timetable, not real-time: always give the user the traffic-info link for disruptions. For trains use the faceabot Rail Belgium tool.
- **TEC bus (Belgium): compare trips** (`tools.be_bus_be_bus_connection.get`): Compare ALL direct TEC bus options (Wallonia, Belgium) from a place to another: every line and direction serving stops within walking distance of the origin and of the destination, ranked by real arrival time at destination (walk included). Gives a recommended option (earliest arrival; with arrive_by: the earliest that arrives with a safety margin) and the alternatives, so you never tell someone to wait for a later bus when another line goes there earlier. 'to' can be a stop or a whole town. Planned official timetable, not real-time: tell the user to confirm with the driver when unsure.
