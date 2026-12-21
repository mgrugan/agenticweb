# Faceabot Rail Finland (VR)

Finnish trains (VR, Helsinki commuter): live direct trains and departures. Free, no key.

Hosted MCP server `https://faceabot.com/tools-mcp/fi-rail`, listed in the official MCP registry as `com.faceabot/rail-finland`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Direct Finnish trains between two stations (VR)** (`tools.rail_finland_fi_train_connections.get`): Direct trains between two Finnish stations (VR long-distance and Helsinki commuter trains): departure and arrival times, tracks, live delays, cancellations. Direct trains only (no transfers). Use when: someone travels by train in Finland (e.g. Helsinki to Tampere). Example: {"from":"Helsinki","to":"Tampere"}
- **Find a Finnish station** (`tools.rail_finland_fi_find_station.search`): Finds Finnish passenger stations matching a word (Finnish or Swedish name), with their short codes. Use when: a station name is ambiguous or misspelled. Example: {"query":"Helsinki"}
