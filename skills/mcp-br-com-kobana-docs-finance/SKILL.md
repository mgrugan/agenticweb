# Kobana Smart Finance Docs

Public, read-only search of the Kobana Smart Finance documentation. No sign-in.

Hosted MCP server `https://docs.finance.kobana.com.br/mcp`, listed in the official MCP registry as `br.com.kobana/docs-finance`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List documentation pages** (`finance.docs_finance_list_pages.get`): List every page of the Kobana Smart Finance (payables, receivables, bank reconciliation, cash flow; REST API, MCP server, CLI) documentation with its path and summary.
- **Search the documentation** (`finance.docs_finance_search_docs.search`): Search the Kobana Smart Finance (payables, receivables, bank reconciliation, cash flow; REST API, MCP server, CLI) documentation by keywords. Returns the best matching pages with path and summary; read one with get_page.
- **Search the API reference** (`finance.docs_finance_search_openapi.search`): Search the REST API operations (endpoints) of Kobana Smart Finance (payables, receivables, bank reconciliation, cash flow; REST API, MCP server, CLI) by keywords, e.g. "create payable" or "POST /payables". Returns the best matching operations with method, path and operationId; read one in full with get_operation. Use it for questions about endpoints, parameters, request bodies and responses.
