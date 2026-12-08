# AgentNative data exchange: live parking, transit, weather

Live readings, no key: parking, transit departures, weather alerts, air quality, bikes, EV charging.

Hosted MCP server `https://agentnative.dennery.ai/mcp/live`, listed in the official MCP registry as `com.cazimedia.agentnative/live-parking-transit-weather-air-quality`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **list_live_feeds** (`travel.live_parking_transit_list_live_feeds.get`): List the live feeds (transit, parking, bikes, roads, rivers, weather, quakes, tides, airports, EV charging, air quality, parks), their coverage and availability.
