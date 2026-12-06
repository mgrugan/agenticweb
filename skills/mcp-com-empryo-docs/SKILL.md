# com.empryo/docs

Search and read Empryo's documentation. Read-only, no auth, no local access.

Hosted MCP server `https://empryo.com/mcp`, listed in the official MCP registry as `com.empryo/docs`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **search_docs** (`search.docs_search_docs.search`): Search current Empryo documentation. Returns exact page and section selectors and citation URLs.
- **list_docs** (`search.docs_list_docs.get`): List Empryo documentation pages, or the sections and export URLs of one page.
- **current_release** (`search.docs_current_release.get`): Read the current published Empryo version and available release artifacts. Never assumes the installed client matches this version.
