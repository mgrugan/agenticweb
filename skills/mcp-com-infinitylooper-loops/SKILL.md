# InfinityLooper

Search and download free looping video backgrounds for streams, calls, wallpapers and screens.

Hosted MCP server `https://infinitylooper.com/mcp`, listed in the official MCP registry as `com.infinitylooper/loops`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search looping video backgrounds** (`media.loops_search_loops.search`): Find loops to preview without signing in or using a download. The query takes plain words and ranks like the site's search box (spelling variants, synonyms, plurals, typo repair; words with no match are set aside and reported in search.dropped). Filters narrow the results. Answers {data, next_cursor, total, search}; each loop has id, slug, title, url, description, best_for, tags, themes, preview_url, poster_url, file (width, height, orientation, duration_seconds, has_audio, size) and licence. Pass next_cursor back as cursor for more.
- **List themes** (`media.loops_list_themes.get`): The library's themes (rain, fireplace, space and so on) with their ids and loop counts, for search_loops's theme filter. Uses none of the download allowance.
