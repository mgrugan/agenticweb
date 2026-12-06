# Near Fine

Search booksellers worldwide for any book, new or used, and set alerts for copies not listed yet.

Hosted MCP server `https://nearfine.com/mcp`, listed in the official MCP registry as `com.nearfine/books`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List sources** (`media.books_list_sources.get`): List the bookseller catalogs Near Fine searches, each with its bookseller, its type where known (the kinds search_books' seller_type takes), its page URL and the countries it serves. Pass a country to see only the sources that serve buyers there, and seller_type to see only some kinds. When the buyer has signed in, their favourite booksellers carry favourite: true and their hidden booksellers carry hidden: true.
