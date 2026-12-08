# EvalGate Docs

Search and read EvalGate's public documentation. Read-only, no account or credential needed.

Hosted MCP server `https://www.evalgate.com/api/mcp/docs`, listed in the official MCP registry as `com.evalgate/evalgate-docs`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **docs_list** (`search.evalgate_docs_docs_list.get`): List every published EvalGate documentation page. Use it to browse the catalog when you do not have a search term or slug. Returns each page's slug, title, URL and summary; pass limit/cursor to page through results, or omit both for the whole catalog.
- **docs_search** (`search.evalgate_docs_docs_search.search`): Search published EvalGate documentation by keyword. Use it first when you have a question or topic but no page slug. Returns up to 10 ranked matches with slug, title, URL and summary; read a match in full with docs_get.
