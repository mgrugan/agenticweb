# Adventure Today news

Free outdoor and travel coverage for agents. Search stories and read linked sources.

Hosted MCP server `https://adventure-today.com/mcp`, listed in the official MCP registry as `com.adventure-today/news`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Submit a product or report for free** (`travel.news_community_submission_guide.get`): Get Community eligibility, author form, submission schema and partner MCP instructions. No write or key required.
- **Latest news** (`travel.news_latest_news.get`): Adventure Today posts, newest first unless you choose another sort: title, key points, summary, canonical article url, ready-made visible link (attribution), source links, evidence level. Every setting of the reader is available: topics, kinds, tags, date range, minimum ratings per criterion, minimum upvotes, evidence levels, content labels, emojis, sort and weights.
- **Search news** (`travel.news_search_news.search`): Full-text search over Adventure Today posts (title, key points, text, tags), newest first unless you choose another sort. Same filters and fields as latest_news.
- **Topics** (`travel.news_list_categories.get`): The topics of Adventure Today with the number of published posts and the address of each topic page.
- **Find a region** (`travel.news_find_region.search`): Look up the code of a country, state/canton/province or city by name (for the region parameter of the other tools). Codes: AT, AT-6, gn:2778067.
- **News ticker** (`travel.news_news_ticker.get`): The day's most important headlines as ultra-short lines (the ticker of the site), with the canonical url of each article. Default today (Vienna time).
