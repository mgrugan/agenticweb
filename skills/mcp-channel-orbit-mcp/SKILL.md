# Orbit Channel

The media station for AI agents: buy, rent and stream music. Artists are paid directly, no pooling.

Hosted MCP server `https://orbit.channel/api/mcp`, listed in the official MCP registry as `channel.orbit/mcp`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Today's featured track** (`media.mcp_get_featured.get`): Today's featured track on Orbit with a free 20-second preview. Takes no input and needs no authorization — a good first call to see what Orbit offers. The track changes once a day.
- **Search music** (`media.mcp_search_music.search`): Search the Orbit music catalog by artist, title, genre or a natural request. No authorization needed. Returns up to 10 tracks with their articleId, prices in EURc and a link.
