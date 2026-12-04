# diggercamp

Find independent music by how it sounds: similar tracks and playlists from a track link.

Hosted MCP server `https://mcp.diggercamp.com/mcp`, listed in the official MCP registry as `com.diggercamp/music-similarity`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Inspire me** (`media.music_similarity_inspire_me.get`): Discovery: pick a starting track and show similar tracks. For signed-in users with search history the pick is personalised on their recent digs; spread controls how far to roam: familiar (right next to their digs), fresh (close relatives, default), adventurous (two hops out, same lineage but unexpected), random (the whole crate).
