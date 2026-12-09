# Book Search (Open Library)

Search books and authors across Open Library, the Internet Archive open catalog.

Hosted MCP server `https://invokera.com/r/book-search`, listed in the official MCP registry as `com.invokera/book-search`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **search_authors** (`shopping.book_search_search_authors.search`): Search authors by name. Returns author records (name, birth date, top work, work count) matching the query. Returns: Matching author records..
- **search_books** (`shopping.book_search_search_books.search`): Search books by keyword. Full-text search across titles, authors and subjects. Keep "fields" small to avoid huge responses. Returns: Matching book records..
