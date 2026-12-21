# Fishing MCP

Search public fishing courses and read lesson notes, activities and original sources.

Hosted MCP server `https://fishing.coach/api/mcp`, listed in the official MCP registry as `coach.fishing/fishing-learning`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **list_tracks** (`search.fishing_learning_list_tracks.get`): List the four public Fishing learning paths with their titles, summaries and track slugs for search_lessons.
- **search_lessons** (`search.fishing_learning_search_lessons.search`): Search public Fishing lessons by topic or track. Returns matching lesson summaries and slugs for get_lesson.
