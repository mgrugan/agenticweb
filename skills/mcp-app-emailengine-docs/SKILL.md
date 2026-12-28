# EmailEngine Documentation

Search the EmailEngine documentation, API reference, changelog and source code. No account needed

Hosted MCP server `https://mcp.emailengine.app`, listed in the official MCP registry as `app.emailengine/docs`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search the documentation** (`search.docs_search_docs.search`): Full-text search over the EmailEngine documentation, the API reference, the emailengine.app pages and the account/licence/support notes. Returns the best matching sections with their links. Use several short keyword queries rather than one long sentence.
- **Search the EmailEngine changelog** (`search.docs_search_changelog.search`): Search the EmailEngine changelog (every release) for fixes and features. Each result names the release it shipped in, its date and the release link. Use it to answer whether a problem is fixed, in which version, and whether upgrading would help. Use short keyword queries.
- **Search the EmailEngine source** (`search.docs_search_code.search`): Search the EmailEngine source code (latest release) for lines containing all the given terms, case-insensitive. Use for environment variables (EENGINE_*), setting names, defaults and exact behaviour the docs do not state.
