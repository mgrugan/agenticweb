# Edgepedia

Search and read Edgepedia, a free and growing encyclopedia with citations. No key.

Hosted MCP server `https://www.edgepedia.org/mcp`, listed in the official MCP registry as `ai.edgechat/edgepedia`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Edgepedia** (`search.edgepedia_search.search`): Search an encyclopedia for facts about a person, place, thing, event, or concept: Edgepedia, more than 500,000 articles with citations. Pass the subject's name ("Mount Fuji", "photosynthesis"), not a question; other names and misspellings match, and when no title matches, articles whose text does follow, marked `match: fulltext`. Returns results with id, title, url, and preview text, plus a `topic:` result when the query names a topic ("painters"); pass an id to `fetch`. `limit` and `page` reach further results.
