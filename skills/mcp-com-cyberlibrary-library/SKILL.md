# Cyber Library

Search and read Cyber Library, a free structured cybersecurity knowledge base. Read-only, no auth.

Hosted MCP server `https://www.cyberlibrary.com/api/mcp`, listed in the official MCP registry as `com.cyberlibrary/library`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search the Cyber Library** (`search.library_search_library.search`): Full-text search over the published pages of cyberlibrary.com (titles, descriptions, paths). Returns the best matches with their path and URL; pass a path to get_page to read it. Docs: https://www.cyberlibrary.com/en/mcp
- **List the children of a topic** (`search.library_list_topics.get`): Lists the direct children of a folder of the library (or the six top-level sections when no path is given): title, path, number of sub-pages and description. Docs: https://www.cyberlibrary.com/en/mcp
- **Outline of a branch** (`search.library_get_outline.get`): Indented outline of the library tree below a path (default: whole library) down to a given depth. Useful to understand how a domain is organized before reading pages. Capped at 400 entries. Docs: https://www.cyberlibrary.com/en/mcp
- **Search the planned taxonomy** (`search.library_search_planned_topics.search`): Searches the structure database snapshot of the Cyber taxonomy: every planned topic (8k+), including drafts not yet published on the site, with its status (draft, review, ready, generated, published) and position. Use get_planned_subtree with an id to explore around a match. Docs: https://www.cyberlibrary.com/en/mcp
- **Planned subtree** (`search.library_get_planned_subtree.get`): Outline of the planned taxonomy below a topic id (from search_planned_topics; omit for the Cyber root) with each topic's kind and status. Capped at 400 entries. Docs: https://www.cyberlibrary.com/en/mcp
