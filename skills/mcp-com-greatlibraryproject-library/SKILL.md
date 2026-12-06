# Great Library Project

Free classics as interlinears: search the books, read any passage word by word, look up any word.

Hosted MCP server `https://greatlibraryproject.com/mcp`, listed in the official MCP registry as `com.greatlibraryproject/library`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List the books** (`search.library_list_books.get`): Lists the books in the Great Library Project, a free library of classic and ancient texts (Homer, Plato, the Gospels, Gnostic texts, Ugaritic myths, Dante and more) presented as interlinears: the original-language text with every word glossed in English beneath it, plus a flowing English translation. Returns each book's title, author, original language, how complete it is, why it matters, and links to its landing page and its word-by-word reader. Use this first to find the right book name for get_passage or search.
- **Search the library** (`search.library_search.search`): Finds passages across the library (or in one book) whose English translation or original text contains the query. Returns up to 10 matches as references with one line of English and links; call get_passage to read a match word by word. Greek can be typed with or without accents.
