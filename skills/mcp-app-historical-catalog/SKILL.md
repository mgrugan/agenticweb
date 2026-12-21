# Historical

Read public history lessons, timelines, practice questions and sources.

Hosted MCP server `https://historical.app/api/mcp`, listed in the official MCP registry as `app.historical/catalog`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **search_lessons** (`tools.catalog_search_lessons.search`): Use a historical topic to find up to 30 lessons with dates, text and source IDs. Pass lessonId for an exact reading or omit both inputs to list the 24 paths and choose a pathId for a timeline or quiz.
- **get_sources** (`tools.catalog_get_sources.get`): Use a lesson ID to verify a claim or cite the original reading. Returns source IDs, titles, publishers and URLs. Omit lessonId for the full bibliography.
