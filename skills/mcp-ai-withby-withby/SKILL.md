# WithBy

Washington's mountain passes, checked every few minutes, and stories about places along the road.

Hosted MCP server `https://withby.ai/mcp`, listed in the official MCP registry as `ai.withby/withby`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Mountain passes now** (`tools.withby_passes_now.get`): Use this when someone asks about mountain passes in general, which passes are open, or wants the whole list: Washington's mountain passes in depth, and the passes on the roads out of it. Gives WithBy's verdict for Snoqualmie, Stevens, White and Blewett passes in one line each, then 12 other passes in WSDOT's words, seasonal closures marked, then the passes on the way out, each in its agency's words, with the time WithBy checked. Not for navigation, bookings, or other roads and passes.
- **Stories near a place** (`tools.withby_stories_near.get`): Use this when someone asks what stories Sal has near a town, city, landmark, or highway in Washington (e.g. "North Bend", "Snoqualmie Falls", "I-90"). Gives up to 3 nearby stories or nearest covered towns. Not for navigation, bookings, or places outside Washington.
