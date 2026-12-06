# Faceabot Earthquakes

Recent earthquakes worldwide or near a place, from USGS. Free, no key.

Hosted MCP server `https://faceabot.com/tools-mcp/earthquakes`, listed in the official MCP registry as `com.faceabot/earthquakes`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Recent earthquakes worldwide or near a place** (`places.earthquakes_recent_earthquakes.get`): Recent earthquakes from the USGS real-time catalog (worldwide, up to 30 days): time, magnitude, place, depth, tsunami flag and impact alert; optionally near a city or coordinates. Use when: "earthquakes today", "was there an earthquake in Tokyo?", "séismes en Italie cette semaine". Example: {"min_magnitude":4.5,"days":1} or {"place":"Tokyo","days":7,"min_magnitude":3}
