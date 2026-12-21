# Faceabot Rail Belgium (SNCB/NMBS)

Belgian trains for AI agents: live journeys, departures, delays, disruptions. Free, no key.

Hosted MCP server `https://faceabot.com/tools-mcp/be-rail`, listed in the official MCP registry as `com.faceabot/rail-belgium`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Belgian train connections (SNCB/NMBS)** (`tools.rail_belgium_be_train_connections.get`): Train journeys between two Belgian stations (SNCB/NMBS): departure and arrival times, live delays, platforms, transfers, cancellations. Use when: someone needs to travel by train in Belgium (e.g. Brussels to Liège). Example: {"from":"Bruxelles-Central","to":"Liège-Guillemins"}
- **Live departures from a Belgian station** (`tools.rail_belgium_be_station_departures.get`): Next train departures from one Belgian station: time, destination, platform, live delay, cancellations. Use when: someone is at (or going to) a station and wants the next trains. Example: {"station":"Namur"}
- **Current disruptions on the Belgian rail network** (`tools.rail_belgium_be_rail_disturbances.get`): Current works and disruptions announced on the SNCB/NMBS network. Use when: before advising a train trip in Belgium, to warn about strikes, works or incidents. Example: {}
- **Find a Belgian station name** (`tools.rail_belgium_be_find_station.search`): Finds the exact Belgian station names matching a word (any language). Use when: a station name is ambiguous or misspelled. Example: {"query":"Bruxelles"}
