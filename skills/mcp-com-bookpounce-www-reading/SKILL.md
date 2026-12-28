# BookPounce

Compare books by what you liked, check US ebook offers and read original stories without an account.

Hosted MCP server `https://www.bookpounce.com/mcp`, listed in the official MCP registry as `com.bookpounce.www/reading`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search books** (`tools.reading_search_books.search`): Searches the catalog by title, author, topic, genre, mood or similar-book query. Returns matching books, comparison reasons when available, source pages and country-specific retailer links.
- **Recommend books** (`tools.reading_recommend_books.get`): Returns catalog recommendations, matched and unmatched favorites, comparison reasons and verified book links. Some reasons describe shared tags.
- **Get book deals** (`tools.reading_get_book_deals.get`): Returns recent US ebook promotion observations in USD, filtered by genre, title, author or retailer, with store links and pagination metadata.
- **Find free books** (`tools.reading_find_free_books.search`): Returns recent zero-price US ebook observations from Apple Books and Kindle, with genre and query filters, retailer links and pagination metadata.
- **List genres** (`tools.reading_list_genres.get`): Returns available book genres, moods and catalog coverage.
