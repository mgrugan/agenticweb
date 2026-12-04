# Shelfclub

Search a catalog of 1.7 million books and find books by mood, vibe, pace or genre. Read-only.

Hosted MCP server `https://mcp.shelfclub.app/mcp`, listed in the official MCP registry as `app.shelfclub/books`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search books** (`shopping.books_search_books.search`): Search the ShelfClub book catalog by title or author name. Returns up to 10 books, each with its ShelfClub id, authors, description, reader rating, series, shelfclub.app link, and mood, vibe, pace and genre tags (machine-generated, or voted for by at least three readers of the book).
- **Get trending books** (`shopping.books_get_trending_books.get`): List the books trending on ShelfClub: the books its readers have been shelving come first, then the catalog's most widely read books. Returns up to 10 books, each with its ShelfClub id, authors, description, reader rating, series, shelfclub.app link, and mood, vibe and pace tags (machine-generated, or voted for by at least three readers of the book).
