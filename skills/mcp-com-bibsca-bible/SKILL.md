# Bibsca Bible

Free read-only Bible MCP server: KJV, WEB, Hebrew (WLC), Greek (TR), search, and Strong's lexicon.

Hosted MCP server `https://bibsca.com/mcp`, listed in the official MCP registry as `com.bibsca/bible`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List Bible Books & Translations** (`search.bible_list_bible_books.get`): List all 66 canonical books of the Bible (with slugs, abbreviations, testament, and chapter counts) plus Bibsca's available translations: King James Version (kjv), World English Bible (web), and Original Hebrew/Greek (orig).
- **Search the Bible** (`search.bible_search_bible.search`): Search the Bible by keyword or quoted whole-word phrase (diacritic- and case-insensitive). Filter optionally by translation, book, or testament.
