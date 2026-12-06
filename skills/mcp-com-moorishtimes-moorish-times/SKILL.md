# The Moorish Times

Search, read and cite The Moorish Times: Moroccan history, culture and news, in French and English.

Hosted MCP server `https://mcp.moorish.cloud/mcp`, listed in the official MCP registry as `com.moorishtimes/moorish-times`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search articles and news** (`media.moorish_times_search.search`): Search every article and news brief by words, section, tags, author and date range, in French or English. Accent-insensitive keyword match first, then pieces close in meaning (match: semantic) when keywords find few. An empty query lists the newest pieces first. Returns JSON {results: [{id, title, url, summary, published, ...}], next, total}; next is the cursor for the following page.
- **What's new** (`media.moorish_times_whats_new.get`): A digest of recent pieces grouped by section, featured pieces first: what happened in Morocco today, this week or this month according to The Moorish Times.
- **Site map** (`media.moorish_times_site_map.get`): What the magazine covers: sections with counts and URLs, the most used tags, featured pieces, author pages and series.
- **Series** (`media.moorish_times_series.get`): Running stories the desk follows as one series, such as the 2026 elections or the Sahara. Without a slug, lists every series with its count and latest piece; with one, gives every piece in reading order, oldest first.
- **List tags** (`media.moorish_times_list_tags.get`): Tags with the number of pieces carrying each, most used first, named in the asked edition with both names in the data. Both names are accepted wherever a tag filter is.
