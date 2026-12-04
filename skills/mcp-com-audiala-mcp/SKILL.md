# Audiala

Audio guides for 44,000+ places in 1,900+ cities, with narrated previews in ChatGPT and Claude.

Hosted MCP server `https://mcp.audiala.com/mcp`, listed in the official MCP registry as `com.audiala/mcp`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get trip planner link** (`tools.mcp_get_trip_planner_link.get`): Returns a link that opens Audiala's trip planner for one city, in a browser or in the Audiala mobile app, together with up to 8 places in that city that have an audio guide. Use this when the user asks to plan a trip to that city with Audiala, or to continue planning in Audiala. This tool does not build an itinerary and returns no day-by-day plan: the planner does that after the user opens the link. Read-only.
