# Sidetrip Hacker News

Hacker News front page, search, threads and users. Demo by Sidetrip Connect. No API key.

Hosted MCP server `https://demo-hackernews.sidetrip.ai/mcp`, listed in the official MCP registry as `ai.sidetrip.connect/hackernews`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **top_stories** (`media.hackernews_top_stories.get`): Read the Hacker News front page from the official Firebase API. feed is top (default), new, or best. Returns at most 15 stories (default 8) with id, title, author, score, time, url, and comment count.
- **search_stories** (`media.hackernews_search_stories.search`): Search Hacker News with the keyless Algolia API. kind is story (default), comment, show_hn, ask_hn, or poll. Returns at most 15 hits (default 8).
- **get_item_with_comments** (`media.hackernews_get_item_with_comments.get`): Fetch one Hacker News item and a short comment tree from the official Firebase API. depth is 0 to 2 (default 2). Each level keeps at most 4 comments (default 3). Text is plain and truncated.
- **show_or_ask_hn** (`media.hackernews_show_or_ask_hn.get`): Read the current Show HN or Ask HN list from the official Firebase API. kind is show or ask. Returns at most 15 stories (default 8).
