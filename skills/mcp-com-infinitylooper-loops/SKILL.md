# InfinityLooper

Search and download free looping video backgrounds for streams, calls, wallpapers and screens.

Hosted MCP server `https://infinitylooper.com/mcp`, listed in the official MCP registry as `com.infinitylooper/loops`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search looping video backgrounds** (`media.loops_search_loops.search`): Find loops to preview without signing in or using a download. Search plain words. Filters are strict. With a query, search.scene_match_count and search.alternative_count cover all filtered results. The first search.page_scene_match_count match recognized terms. Check dropped, relaxed, preferences, unsupported and truncated in search. Verify file details separately. A broad request like 'free loops' sets search.browse and returns suggestions. Answers {data, next_cursor, total, search}; each loop has id, slug, title, url, description, best_for, tags, themes, preview_url, poster_url, file (width,
- **List themes** (`media.loops_list_themes.get`): The library's themes (rain, fireplace, space and so on) with their ids and loop counts, for search_loops's theme filter. Uses none of the download allowance.
