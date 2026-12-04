# Polyglot Publishing

Public-domain classics as bilingual books in any pair of 44 languages; returns a payment link.

Hosted MCP server `https://www.polyglot-publishing.com/api/mcp`, listed in the official MCP registry as `com.polyglot-publishing/bilingual-books`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search the catalogue** (`tools.bilingual_books_search_books.search`): Search Polyglot Publishing's catalogue of public-domain literature by title, author, genre or theme. Returns books with their euro prices. Leave the query empty to get the most-read titles. Every book can then be produced in any ordered pair of the 44 languages — call list_editions next.
- **List the languages** (`tools.bilingual_books_list_languages.get`): The 44 languages the books can be produced in. Any ordered pair works: the first is the language the reader is learning, the second the one they already know.
