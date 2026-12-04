# Bayān library

Read-only search of the Quran, hadith and classical books of the four Sunni schools, with citations.

Hosted MCP server `https://bayanlibrary.com/mcp`, listed in the official MCP registry as `com.bayanlibrary/library`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search the library** (`search.library_search.search`): Find passages, hadith and works of Bayān's library. Each passage or hadith comes with its ref, its citation and its public url. works, authors, death_year_from/death_year_to, genres and schools restrict the search: filters combine with AND, values of one filter with OR; take their values from list_works.
- **Read Quran verses** (`search.library_get_verse.get`): Read one verse of the Quran or a run of verses: the Arabic text, the translation with its credit, and refs to the tafsir passages linked to them.
- **Find a work** (`search.library_lookup_work.search`): Find works of the library by title, author or slug; a slug restricts a search to its work.
- **List the works** (`search.library_list_works.get`): List the works of the library with their slug, author_key, author's death year (hijri), genre and school, and the authors, genres and schools they cover: the values search's filters take. The same filters narrow the list.
