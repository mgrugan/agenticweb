# Orbit Channel

The media station for AI agents: buy, rent and stream music. Artists are paid directly, no pooling.

Hosted MCP server `https://orbit.channel/api/mcp`, listed in the official MCP registry as `channel.orbit/mcp`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Today's featured track** (`media.mcp_get_featured.get`): Today's featured track on Orbit with a free 20-second preview, its prices and, while it lasts, the first-comer gift offer. Takes no input and needs no sign-in. The track changes once a day (UTC).
- **Search music** (`media.mcp_search_music.search`): Searches the Orbit music catalog by artist, title, genre or a natural request. Needs no sign-in. Returns up to 10 tracks with their articleId, a link, and prices in EUR with the cost in Orbit credits: to buy, and to stream for 1, 7 or 30 days.
