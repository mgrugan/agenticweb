# Faceabot Transit Norway (Vy, Entur)

Norwegian trains, buses and ferries: live trips and departures (Entur). Free, no key.

Hosted MCP server `https://faceabot.com/tools-mcp/no-transit`, listed in the official MCP registry as `com.faceabot/transit-norway`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Norwegian public transport journeys (trains, buses, ferries)** (`travel.transit_norway_no_connections.get`): Journeys between two places in Norway by train, bus, tram, metro or boat (Vy, SJ Nord, Go-Ahead, Ruter, Skyss…): times, platforms, transfers, live delays, cancellations. Use when: someone travels by public transport in Norway (e.g. Oslo to Bergen). Example: {"from":"Oslo S","to":"Bergen stasjon"}
- **Next departures from a Norwegian station or stop** (`travel.transit_norway_no_station_departures.get`): Next departures from one Norwegian station or stop (train, bus, tram, metro, boat): time, line, destination, platform, live delay, cancellations. Use when: someone is at (or going to) a stop in Norway. Example: {"station":"Oslo S"}
- **Find a Norwegian station or stop** (`travel.transit_norway_no_find_station.search`): Finds Norwegian stations and stops matching a word, with their ids. Use when: a place name is ambiguous or misspelled. Example: {"query":"Bergen"}
