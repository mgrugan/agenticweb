# DankMachine meme sounds

Meme soundboard for AI agents: 38k meme sounds. Find reaction sounds, search, trending, play.

Hosted MCP server `https://dankmachine.com/mcp`, listed in the official MCP registry as `com.dankmachine/dank-meme-sounds`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search meme sounds** (`search.dank_meme_sounds_search_sounds.search`): Search DankMachine meme sound buttons by name, alias, tag, mood or use case. Returns playable MP3 URLs, pixel-art images and pages.
- **Browse candidate sounds with full meme context** (`search.dank_meme_sounds_browse_sounds.get`): Get up to 50 candidate sounds with everything known about each one: about, origin (only when known), how_used, variations, moods, use_cases, good_for platforms, tags and popularity. Filter by mood, use case, category or platform, optionally narrowed by a query.
- **List moods, use cases, platforms and categories** (`search.dank_meme_sounds_list_filters.get`): Every mood, use case, platform and category value that can be used as a filter, with how many sounds have each.
- **Trending sounds** (`search.dank_meme_sounds_get_trending_sounds.get`): The sounds played most on DankMachine in a time window (rising, last hour, 24 hours or 7 days).
- **Random meme sound** (`search.dank_meme_sounds_get_random_sound.get`): A random sound, optionally from one category or with one mood.
- **List categories** (`search.dank_meme_sounds_list_categories.get`): Sound categories with counts.
