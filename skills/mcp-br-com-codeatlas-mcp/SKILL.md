# CodeAtlas

Read-only CodeAtlas service catalog: list, get and search services. No authentication.

Hosted MCP server `https://codeatlas.com.br/mcp`, listed in the official MCP registry as `br.com.codeatlas/mcp`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List CodeAtlas services** (`shopping.mcp_codeatlas_list_services.get`): List every CodeAtlas service with slug, description, capabilities, delivery timeline and canonical URL.
- **Get one CodeAtlas service** (`shopping.mcp_codeatlas_get_service.get`): Return one CodeAtlas service by its stable slug: produto-digital, zelvo-ai or consultoria.
- **Search CodeAtlas services** (`shopping.mcp_codeatlas_search_services.search`): Search CodeAtlas services by business challenge or capability, in Portuguese or English. An empty query returns all services.
