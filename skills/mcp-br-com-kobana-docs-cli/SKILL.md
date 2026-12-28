# Kobana CLI Docs

Public, read-only search of the Kobana CLI documentation. No sign-in.

Hosted MCP server `https://cli.kobana.com.br/mcp`, listed in the official MCP registry as `br.com.kobana/docs-cli`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List documentation pages** (`search.docs_cli_list_pages.get`): List every page of the Kobana CLI (the kobana command-line tool for the APIs of all Kobana products) documentation with its path and summary.
- **Search the documentation** (`search.docs_cli_search_docs.search`): Search the Kobana CLI (the kobana command-line tool for the APIs of all Kobana products) documentation by keywords. Returns the best matching pages with path and summary; read one with get_page.
