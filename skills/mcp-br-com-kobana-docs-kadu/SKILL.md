# Kobana Kadu Docs

Public, read-only search of the Kobana Kadu documentation. No sign-in.

Hosted MCP server `https://docs.kadu.ia.br/mcp`, listed in the official MCP registry as `br.com.kobana/docs-kadu`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List documentation pages** (`search.docs_kadu_list_pages.get`): List every page of the Kadu, the Kobana AI agent that automates tasks (Agent Console, Kadu Playbook; REST API, MCP server, CLI) documentation with its path and summary.
- **Search the documentation** (`search.docs_kadu_search_docs.search`): Search the Kadu, the Kobana AI agent that automates tasks (Agent Console, Kadu Playbook; REST API, MCP server, CLI) documentation by keywords. Returns the best matching pages with path and summary; read one with get_page.
