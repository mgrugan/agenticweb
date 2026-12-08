# Newsmesis

Search and read verified Silicon Valley tech news, with a verdict on every claim. Read-only.

Hosted MCP server `https://newsmesis.com/mcp`, listed in the official MCP registry as `com.newsmesis/news`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search verified tech stories** (`media.news_search_stories.search`): Search Newsmesis's published, verified Silicon Valley tech stories by keyword. Returns up to `limit` story summaries (title, standfirst, desk, dates, confidence, claim counts by verdict, canonical and Markdown URLs) plus the total number of matches and a nextCursor to pass back as `cursor` for the next page (null on the last page). Every term must appear in a story; headline matches rank first, then the newest. Questions work too: function words are ignored, and when no story has every term the stories matching the most terms come back with matchMode "partial". Use it to find coverage of a com
- **Latest verified tech stories** (`media.news_latest_stories.get`): List the newest published Newsmesis stories, newest first, optionally on one desk. Returns story summaries (title, standfirst, desk, dates, confidence, claim counts by verdict, canonical and Markdown URLs) and how many stories the desk or wire holds, plus a nextCursor to pass back as `cursor` for the next page (null on the last page). Use it for "what is new in tech" or to browse one beat; use search_stories to find a specific topic, and get_story for a story's full text.
