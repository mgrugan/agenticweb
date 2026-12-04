# Notícias Nacionais

Análises pessoais e imparciais das notícias do Brasil

Hosted MCP server `https://noticiasnacionais.com.br/wp-json/o4ai/v1/mcp`, listed in the official MCP registry as `br.com.noticiasnacionais/mcp`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Informações do site** (`tools.mcp_get_site_info.get`): Retorna nome, descrição, idioma e recursos para agentes deste site.
- **Buscar conteúdo** (`tools.mcp_search_content.search`): Busca páginas e posts publicados no site. Retorna título, URL, data e resumo.
- **Conteúdo recente** (`tools.mcp_list_recent.get`): Lista os itens publicados mais recentes.
