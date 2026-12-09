# Cape May Scanner

Local news, events, yard sales, tides, flood outlook and weather for Cape May County, New Jersey.

Hosted MCP server `https://capemayscanner.com/mcp`, listed in the official MCP registry as `com.capemayscanner/mcp`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search news** (`travel.mcp_search_news.search`): Search or list Cape May Scanner's published local news stories, newest first. Returns canonical URLs to cite.
- **List events** (`travel.mcp_list_events.get`): List approved community events in Cape May County by date range, town and category, soonest first.
- **List yard sales** (`travel.mcp_list_yard_sales.get`): List approved yard sales in Cape May County that are not over yet, soonest first. Each links to its listing page.
- **Tides** (`travel.mcp_get_tides.get`): High and low tide times and heights for a Cape May County tide station, in feet above MLLW.
- **Tidal flood outlook** (`travel.mcp_get_flood_outlook.get`): Expected water at each high tide in the next 3 days for a tide station, with NWS minor, moderate and major flood levels and any coastal flood alert.
- **Weather alerts** (`travel.mcp_get_weather_alerts.get`): Active National Weather Service alerts for Cape May County and its coastal waters, most important first.
