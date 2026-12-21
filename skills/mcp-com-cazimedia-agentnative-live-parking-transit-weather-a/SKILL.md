# Dennery AgentNative live data: parking, transit, weather, air quality

dennery.ai AgentNative live, no key: parking, transit, weather alerts, air quality, EV charging.

Hosted MCP server `https://agentnative.dennery.ai/mcp/live`, listed in the official MCP registry as `com.cazimedia.agentnative/live-parking-transit-weather-air-quality`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **list_live_feeds** (`travel.live_parking_transit_list_live_feeds.get`): Find live feeds by need (q) or topic, paged by cursor. Pass feed for one feed's parameter schema, example call and source.
