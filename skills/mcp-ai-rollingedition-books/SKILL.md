# Rolling Edition

Search, read and cite technical books whose code examples run on each edition's pinned versions.

Hosted MCP server `https://rollingedition.ai/mcp`, listed in the official MCP registry as `ai.rollingedition/books`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List the books** (`search.books_list_books.get`): List Rolling Edition's books: each one's slug, title, summary, level, areas and skills, its current edition, the date its examples last passed, how many of its examples pass, and its link. Give `topic`, an area or skill ID such as "data-engineering" or "large-language-models", to list only the books on it. Each book lists the languages Rolling Edition has translated it into.
- **Search the books** (`search.books_search_books.search`): Find the passages that best match `query`, by its words, across every book or within one (`book`, a slug). Each result has its book, edition, section ID and title, a snippet, and the citation block to cite it with. Read a whole result with get_section. `limit` is 5 unless you ask for up to 10.
- **Define a term** (`search.books_define.get`): What a term means in Rolling Edition's books, as a book defines it: each concept whose term or alias matches, with its definition in the book's own words, the book and the section that defines it, the edition, the version of each package it's true for, how it relates to other concepts, and the section's citation block. Give `book`, a slug, to look in one book, or `context`, an area or skill ID such as "search-and-recommendation", for one meaning. With no exact match, the closest terms come, marked partial. Give `language`, such as "es" or "Spanish", for each concept's term as Rolling Edition's
