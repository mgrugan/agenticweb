# ChinaHue journeys and travel guides

Read ChinaHue’s private China journeys, starting prices and travel guides. Read-only, no sign-in.

Hosted MCP server `https://chinahue.com/mcp`, listed in the official MCP registry as `com.chinahue/docs`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search ChinaHue journeys** (`travel.docs_search_journeys.search`): Search ChinaHue’s published private journeys through China by free text, destination, trip length or budget. Returns each matching journey’s route, duration, starting price, slug and page URL. Start here, then call get_journey for a day-by-day itinerary.
- **Read ChinaHue planning guidance** (`travel.docs_get_trip_planning_guide.get`): Read ChinaHue’s planning guidance as Markdown for one topic: how prices are set, how a trip is planned, how to contact a journey designer, who the local guides are, or practical advice for travelling in China. It does not return journeys; use search_journeys for those.
