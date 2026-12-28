# Faceabot Rail Ireland (Irish Rail, DART)

Irish trains and DART: live direct trains in the next 90 minutes, departures. Free, no key.

Hosted MCP server `https://faceabot.com/tools-mcp/ie-rail`, listed in the official MCP registry as `com.faceabot/rail-ireland`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Direct Irish trains between two stations, next 90 minutes (Irish Rail)** (`tools.rail_ireland_ie_train_connections.get`): Direct trains leaving in the next 90 minutes between two stations in Ireland (Irish Rail Intercity, Commuter, DART, Enterprise to Belfast): departure and arrival times, live delay, where the train is now. Live data only: no later days, no transfers. Use when: someone wants to take a train in Ireland now or soon (e.g. Dublin to Cork). Example: {"from":"Dublin Heuston","to":"Cork"}
- **Next trains from an Irish station** (`tools.rail_ireland_ie_station_departures.get`): Next train departures from one Irish station within the next 90 minutes: time, train, destination, live delay, last reported position. Includes DART and commuter trains. Use when: someone is at (or going to) a station in Ireland. Example: {"station":"Dublin Connolly"}
- **Find an Irish station** (`tools.rail_ireland_ie_find_station.search`): Finds Irish Rail stations (Republic of Ireland and Northern Ireland lines served by Irish Rail) matching a word, with their codes. Use when: a station name is ambiguous or misspelled. Example: {"query":"Dublin"}
