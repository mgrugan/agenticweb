# PRISMINTEL

Multi-bloc geopolitical triage across Western, Eurasian, Regional, and Global South media.

Hosted MCP server `https://prismintel.app/api/mcp`, listed in the official MCP registry as `app.prismintel/triage`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get four-bloc briefing summary** (`tools.triage_get_geopolitical_triage.get`): Returns PrismIntel's latest saved briefing summary for a geopolitical topic: the bottom line up front, the cross-bloc consensus index, the main narrative fault line, how Western, Eurasian, regional and Global South media each frame it (tone per bloc), when it was compiled, and a link to the full briefing. Use it when someone asks how different parts of the world are reporting a conflict, crisis, chokepoint or trade dispute. It never compiles new analysis; if no briefing is saved for the topic it says so and links to where one can be compiled.
- **List monitored theaters** (`tools.triage_list_monitored_theaters.get`): Lists the geopolitical topics PrismIntel currently has saved briefings for, with each one's language, consensus index, compile time, freshness and link. Use it to see what is covered before asking for a specific topic.
