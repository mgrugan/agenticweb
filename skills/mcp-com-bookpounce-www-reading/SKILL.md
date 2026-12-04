# BookPounce

Find your next read, free ebook deals, retailer links and original stories.

Hosted MCP server `https://www.bookpounce.com/mcp`, listed in the official MCP registry as `com.bookpounce.www/reading`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search books** (`search.reading_search_books.search`): Find books by title, author, topic, genre or mood in the BookPounce catalog, or ask for books like a title ("books like Piranesi") to get similar books with reasons. Returns source pages and country-specific store links.
- **Recommend books** (`search.reading_recommend_books.get`): Get diverse book recommendations from books a reader enjoyed, genres and moods. Explains the actual seed book behind each match. Uses public catalog only, no account or email.
- **Get book deals** (`search.reading_get_book_deals.get`): Find recently observed free and low-price ebook promotions by genre, title, author or store. Paginate with next_offset. Prices are observations, not guarantees. Promotion feed is USD for the US storefront.
- **Find free books** (`search.reading_find_free_books.search`): Find free ebooks on Apple Books and Kindle, including children and young adult shelves. Filter by genre, query and store; paginate with next_offset. US price observations only. Reading and downloading happen at the retailer.
- **List genres** (`search.reading_list_genres.get`): List available book genres, moods and catalog coverage.
- **List stories** (`search.reading_list_stories.get`): Find free original BookPounce stories to read. Choose children or adults explicitly; children is the default.
