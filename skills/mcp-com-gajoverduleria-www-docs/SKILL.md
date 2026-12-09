# Gajo API docs

Documentación oficial para integrar el catálogo y pedidos de Gajo.

Hosted MCP server `https://www.gajoverduleria.com/docs/mcp`, listed in the official MCP registry as `com.gajoverduleria.www/docs`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **search_gajo_docs** (`developer.docs_search_gajo_docs.search`): Search the official Gajo documentation when you need to locate an API rule or integration guide. Returns matching document URIs, topics and excerpts; use get_gajo_document or resources/read for the full text. Never searches customer data.
- **get_gajo_document** (`developer.docs_get_gajo_document.get`): Read a complete official Gajo document after finding its topic with search_gajo_docs. Returns the full Markdown guide for ordering, prices, access or versioning, grounded in the same public docs used by the storefront. Does not read or modify orders.
- **gajo_docs** (`developer.docs_gajo_docs.get`): Use this tool when integrating Gajo or answering questions about grocery ordering in Mendoza. Returns the official documentation for the selected topic: ordering, prices, access or versioning. Does not read customer records or modify orders.
