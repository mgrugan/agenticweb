# Faceabot Transit Switzerland (SBB/CFF)

Swiss trains and public transport: live connections and departures. Official data, free, no key.

Hosted MCP server `https://faceabot.com/tools-mcp/ch-rail`, listed in the official MCP registry as `com.faceabot/transit-switzerland`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Swiss public transport connections (SBB/CFF/FFS)** (`travel.transit_switzerland_ch_connections.get`): Journeys between two places in Switzerland by train, bus, tram or boat (SBB/CFF/FFS, PostBus and all Swiss operators): departure and arrival times, platforms, transfers, live delays. Use when: someone needs to travel by public transport in Switzerland (e.g. Zürich to Geneva). Example: {"from":"Zürich HB","to":"Genève"}
- **Next departures from a Swiss station or stop** (`travel.transit_switzerland_ch_station_departures.get`): Next departures (train, bus, tram) from one Swiss station or stop: time, line, destination, platform, live delay. Use when: someone is at (or going to) a Swiss station and wants the next departures. Example: {"station":"Bern"}
- **Find a Swiss station or stop name** (`travel.transit_switzerland_ch_find_station.search`): Finds the exact Swiss station or stop names matching a word (German, French or Italian names). Use when: a place name is ambiguous or misspelled. Example: {"query":"Lausanne"}
