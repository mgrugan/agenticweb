# Inciteful Academic Literature Search

Citation graph search over OpenAlex: similar papers, citation networks, paths and BibTeX export.

Hosted MCP server `https://incitefulmed.com/academic/mcp`, listed in the official MCP registry as `com.incitefulmed/academic`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search the literature** (`search.academic_search_literature.search`): A live keyword search of OpenAlex (CC0 metadata), not of the citation graph snapshot. It matches titles, abstracts and full text where OpenAlex has it, ranked by relevance. Use it to find seed papers when you have a topic but no DOIs yet. Keyword matches miss related work that uses different words, which the citation graph finds. It is not a systematic search. Returns OpenAlex ID, DOI, title, year, venue, global cited_by_count, type, is_retracted and has_abstract; page with next_cursor. limit is at most 50. Rows carry no abstracts or authors.
