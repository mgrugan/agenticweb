# AllePets Commerce

Busca publica de servicos pet, Shopping, Academy, adocao e Castrapet no Brasil.

Hosted MCP server `https://allepets.com/mcp`, listed in the official MCP registry as `com.allepets/commerce`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **list_service_types** (`tools.commerce_list_service_types.get`): Lista categorias de servicos pet da AllePets.
- **search_courses** (`tools.commerce_search_courses.search`): Consulta cursos publicos da Academy e links oficiais.
- **search_products** (`tools.commerce_search_products.search`): Pesquisa Shopping oficial. Links de produto preservam o fluxo comercial e afiliados.
- **search_books** (`tools.commerce_search_books.search`): Consulta livros da livraria publica AllePets.
- **list_adoption_pets** (`tools.commerce_list_adoption_pets.get`): Lista animais publicamente disponiveis para adocao; solicite pelo site.
- **list_public_modules** (`tools.commerce_list_public_modules.get`): Links oficiais para modulos AllePets, inclusive AlleTag, cadastro e GovTech/Castrapet. Nao executa operacoes privadas.
