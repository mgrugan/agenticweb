# RevOps wiki and skills

Search and read the open-source RevOps wiki and RevOps agent skills. Read-only.

Hosted MCP server `https://davidcelekli.com/mcp/docs`, listed in the official MCP registry as `com.davidcelekli/docs`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search the RevOps wiki and skills** (`search.docs_search_docs.search`): Searches the RevOps wiki (metrics, failure modes, case studies, templates, roles, sources) and the open-source RevOps agent skills by keywords. Each result has an id: pass it to fetch_doc for the full text. Keyword search: a question that describes a situation rarely uses the words of the page that answers it. Search twice, each with limit 20: the question as written, and a rewrite that names what it is about in the wiki's own terms (the metric, process or failure mode). Then choose the best five from the titles and descriptions, not simply the first five.
- **List the RevOps wiki's sections and the skills** (`search.docs_list_docs.get`): Lists what the docs hold, for browsing without a search: each wiki page type with its page count and a few example ids, and every RevOps agent skill with its id and what it does.
