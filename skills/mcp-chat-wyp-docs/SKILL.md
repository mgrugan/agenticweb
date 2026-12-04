# WYP.chat documentation

Read-only WYP.chat docs: help, guides, glossary, trade and channel pages, in fr, es, en.

Hosted MCP server `https://wyp.chat/mcp`, listed in the official MCP registry as `chat.wyp/docs`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search the WYP.chat documentation** (`developer.docs_search_docs.search`): Free-text search in the WYP.chat help centre, guides, glossary, industry pages and channel pages (French, Spanish, English). Returns the best matching pages with title, canonical url, Markdown url, type, language, last update and an excerpt. Read a result with get_doc_page.
- **List the WYP.chat documentation pages** (`developer.docs_list_doc_pages.get`): Lists documentation pages by type (help, guides, glossary, industries, channels) and language (fr, es, en), in a stable order, with title, url and a one-sentence description. Both filters are optional; use offset to page through long lists.
