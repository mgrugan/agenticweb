# Kobana Dunning Docs

Public, read-only search of the Kobana Dunning documentation. No sign-in.

Hosted MCP server `https://docs.dunning.kobana.com.br/mcp`, listed in the official MCP registry as `br.com.kobana/docs-dunning`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List documentation pages** (`search.docs_dunning_list_pages.get`): List every page of the Kobana Collection Flow (dunning: multichannel collection rules, agreements, disputes, credit bureau reporting and protest; REST API, MCP server, CLI) documentation with its path and summary.
- **Search the documentation** (`search.docs_dunning_search_docs.search`): Search the Kobana Collection Flow (dunning: multichannel collection rules, agreements, disputes, credit bureau reporting and protest; REST API, MCP server, CLI) documentation by keywords. Returns the best matching pages with path and summary; read one with get_page.
- **Search the API reference** (`search.docs_dunning_search_openapi.search`): Search the REST API operations (endpoints) of Kobana Collection Flow (dunning: multichannel collection rules, agreements, disputes, credit bureau reporting and protest; REST API, MCP server, CLI) by keywords, e.g. "create charge" or "POST /v1/charges". Returns the best matching operations with method, path and operationId; read one in full with get_operation. Use it for questions about endpoints, parameters, request bodies and responses.
