# Kobana Hub (Risco Sacado) Docs

Public, read-only search of the Kobana Hub (Risco Sacado) documentation. No sign-in.

Hosted MCP server `https://docs.hub.kobana.com.br/mcp`, listed in the official MCP registry as `br.com.kobana/docs-hub`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List documentation pages** (`search.docs_hub_list_pages.get`): List every page of the Kobana Risco Sacado (B2B receivables anticipation: anticipations, receivables, assignors, drawees, agreements, supplier portal; REST API, webhooks) documentation with its path and summary.
- **Search the documentation** (`search.docs_hub_search_docs.search`): Search the Kobana Risco Sacado (B2B receivables anticipation: anticipations, receivables, assignors, drawees, agreements, supplier portal; REST API, webhooks) documentation by keywords. Returns the best matching pages with path and summary; read one with get_page.
