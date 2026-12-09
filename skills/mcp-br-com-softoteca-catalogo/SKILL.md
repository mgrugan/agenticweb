# Softoteca

Catálogo de software do Brasil: fichas com a origem de cada dado, preços em reais e comparação.

Hosted MCP server `https://softoteca.com.br/mcp`, listed in the official MCP registry as `br.com.softoteca/catalogo`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Listar categorias** (`tools.catalogo_listar_categorias.get`): Lista as categorias do catálogo que têm software publicado, com o slug, o tipo (B2B ou B2C) e quantos softwares cada uma tem. Use para achar o slug certo antes de buscar_softwares com filtro de categoria, ou para mostrar o que o catálogo cobre.
