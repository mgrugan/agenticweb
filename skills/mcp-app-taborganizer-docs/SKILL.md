# Tab Organizer App documentation

Search and read the Tab Organizer App docs and release notes in English and German. Read-only.

Hosted MCP server `https://www.taborganizer.app/mcp`, listed in the official MCP registry as `app.taborganizer/docs`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search the docs** (`search.docs_search_docs.search`): Search the Tab Organizer App documentation. Returns the best matching pages with id, address and a short excerpt; read one with get_doc.
- **List all docs pages** (`search.docs_list_docs.get`): List every documentation page with its id, title and address.
- **Release notes** (`search.docs_get_release_notes.get`): What changed in Tab Organizer App: the newest release, a given version, or the last few releases.
