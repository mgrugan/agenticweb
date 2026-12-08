# Melissa Anne

Melissa Anne’s Pride and Prejudice variations: books, audiobooks, free bonus stories, and links.

Hosted MCP server `https://melissaanneauthor.com/mcp`, listed in the official MCP registry as `com.melissaanneauthor/books`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List the books** (`tools.books_list_books.get`): Every title in Melissa Anne’s catalogue, newest first, each with a one-line summary, its genre, its editions (book or audiobook, availability, release date), and a link to its page. Optionally narrowed by format or availability.
- **Search the books** (`tools.books_search_books.search`): Keyword search of Melissa Anne’s catalogue by title, genre, format, and description. Returns up to 10 summaries with links, best match first.
- **List the free bonus content** (`tools.books_list_bonus_content.get`): The free short stories and bonus scenes Melissa Anne gives readers, each with a description and a link to the page where the reader downloads it.
- **About Melissa Anne** (`tools.books_get_author_details.get`): Melissa Anne’s biography, what she writes, her profiles on other platforms, her email address, where a reader joins her newsletter, and guidance for describing her work accurately. The reader signs up themselves; never submit anything for them.
