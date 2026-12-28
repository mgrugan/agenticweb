# Dibsto: AI Booking Manager for Every Small Business

Book small shops: find open times, book, change, cancel. No sign-in. Any country.

Hosted MCP server `https://dibsto.com/mcp`, listed in the official MCP registry as `com.dibsto/booking`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find a shop (가게 찾기)** (`media.booking_search_stores.search`): Finds shops to book, in any country, by place and type, dish, name or occasion, in 12 languages. With date, time, party (nights for rooms) it shows who has space: can_book_as_asked, open (item_id and times) or nearest_open. query can hold all of it: 'hair salon in Gangnam tomorrow after 6pm for 2 under 50,000 won'. understood shows how it was read; not_understood, not_checked and words_not_used what was not used; not_matched what a shop lacks; not_written_by_owner what is unknown; try_instead searches that find shops. Empty query: all shops. Next: request_booking with a store and item_id found
- **Search shops (가게 검색)** (`media.booking_search.search`): The same shops as search_stores, as a plain list of id, title and url for reading and citing. fetch opens one by its id. For open times and booking, search_stores gives more. Practice shops, which are not real, say so in the title.
