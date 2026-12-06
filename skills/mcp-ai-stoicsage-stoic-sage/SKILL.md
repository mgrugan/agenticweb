# Stoic Sage

Semantic search and citation of Stoic texts: Marcus Aurelius, Seneca and Epictetus.

Hosted MCP server `https://stoicsage.ai/mcp`, listed in the official MCP registry as `ai.stoicsage/stoic-sage`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Stoic texts** (`search.stoic_sage_search_texts.search`): Semantic search across the Stoic corpus (Marcus Aurelius, Seneca, Epictetus). Returns ranked passages with source, book/chapter, entry, text, and score. Does not cover the thematic essays at /notes — those are HTML pages, not corpus entries. Use get_entry instead when you already know the exact citation.
- **Today's reflection** (`search.stoic_sage_daily_reflection.get`): Get today's date-seeded Stoic reflection and its AI commentary (if generated). The same passage is returned for every caller on a given UTC date.
