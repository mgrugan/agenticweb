# Faceabot Rail Belgium (SNCB/NMBS)

Belgian trains for AI agents: live journeys, departures, delays, disruptions. Free, no key.

Hosted MCP server `https://faceabot.com/tools-mcp/be-rail`, listed in the official MCP registry as `com.faceabot/rail-belgium`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Current disruptions on the Belgian rail network** (`tools.rail_belgium_be_rail_disturbances.get`): Current works and disruptions announced on the SNCB/NMBS network. Use when: before advising a train trip in Belgium, to warn about strikes, works or incidents. Example: {}
- **Find a Belgian station name** (`tools.rail_belgium_be_find_station.search`): Finds the exact Belgian station names matching a word (any language). Use when: a station name is ambiguous or misspelled. Example: {"query":"Bruxelles"}
