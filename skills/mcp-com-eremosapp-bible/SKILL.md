# Eremos Thai Bible

Quote the Eremos Translation (Thai Bible, CC0) word for word: passages, search, decision notes.

Hosted MCP server `https://mcp.eremosapp.com/mcp`, listed in the official MCP registry as `com.eremosapp/bible`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search the Thai text** (`search.bible_search_text.search`): Find verses in the Eremos Translation whose Thai text contains the given words (all words must appear). Optionally limit to one book. Returns up to `limit` verses with references.
- **List the books** (`search.bible_list_books.get`): List all 66 books with English and Thai names, USFM codes and chapter counts.
