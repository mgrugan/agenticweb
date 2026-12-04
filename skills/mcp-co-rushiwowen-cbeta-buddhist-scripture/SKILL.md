# RuShiWoWen Buddhist Scripture Tools

CBETA MCP tools to search, browse and read Chinese Buddhist scripture, sutra, Tipitaka texts.

Hosted MCP server `https://rushiwowen.co/mcp`, listed in the official MCP registry as `co.rushiwowen/cbeta-buddhist-scripture`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Buddhist scripture** (`search.cbeta_buddhist_scrip_search_scripture.search`): Search public Buddhist scripture paragraphs by keyword. Use this when you need passages, quotations, or source text for a Buddhist topic.
- **Search Buddhist scripture by meaning** (`search.cbeta_buddhist_scrip_search_scripture_semantic.search`): Find public Buddhist scripture passages by topic, paraphrase, or natural-language question. Returns the source text, book title, page and paragraph IDs, and similarity score. Subject to daily search quotas.
- **List Buddhist scriptures** (`search.cbeta_buddhist_scrip_list_books.get`): Browse the public Buddhist scripture catalog with optional search, locale, and pagination filters.
- **Check API health** (`search.cbeta_buddhist_scrip_get_health.get`): Check the public service health endpoint before relying on live API data.
