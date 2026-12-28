# Summiz

Read and create digests of YouTube videos, web pages and PDFs, and sort them into folders.

Hosted MCP server `https://www.summiz.ai/mcp`, listed in the official MCP registry as `ai.summiz/summiz`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search digests** (`tools.summiz_search_digests.search`): Searches the digests of the Summiz catalog or of the account's library by keyword. list_digests lists them without keywords. search_youtube_videos searches YouTube, for videos that may have no digest yet.
- **List digests** (`tools.summiz_list_digests.get`): Lists digests without keywords, from the Summiz catalog, the account's library or one of its folders. search_digests finds the ones on a subject.
