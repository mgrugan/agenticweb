# danyvin Music

Find free to use background music for videos by mood, genre, BPM and length, with license terms.

Hosted MCP server `https://danyvin.com/mcp`, listed in the official MCP registry as `com.danyvin/music`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search music** (`media.music_search_music.search`): Search the danyvin catalogue of background music. Combine a free-text query (instrument, style, scene: "calm piano for a spa") with genre, mood, use case, tempo and length filters. Each track comes with a link to its page, a full-length MP3 and the credit line. Call list_categories for the valid genre, mood and use_case values.
- **List playlists** (`media.music_list_playlists.get`): The curated playlists, each built for one use: a hotel lobby, a spa, a shop, a restaurant, an open house, a slideshow, a YouTube intro and so on. Use this when someone needs a ready set of music rather than one track, then get_playlist for the tracks.
- **List categories** (`media.music_list_categories.get`): The genres, moods and use cases that search_music filters by.
- **Get licence terms** (`media.music_get_license_terms.get`): What a use of the music requires: whether the Free plan covers it, and which plan or single-track licence does. Pass `use` for one situation, or nothing for the full terms (plans, prices, single-track licences, YouTube Content ID).
