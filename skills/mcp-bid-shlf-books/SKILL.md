# Shelf book catalogue

Search 13,800,000 books, authors and series in 33 languages: ISBNs, editions, reading order

Hosted MCP server `https://shlf.bid/mcp`, listed in the official MCP registry as `bid.shlf/books`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List suspects** (`media.books_list_suspects.get`): Books and authors whose facts from book websites look wrong, found when the crawler last wrote its facts: records with different birth or death years, awards before the book, a series name as original title, one record on several entries, broken letters. A hint, not proof: check with get_page and a source, then use suggest_edits
- **Search** (`media.books_search.search`): Search books, authors or series by words, with filters for books. Answers ids, titles, authors, years and how widely read
