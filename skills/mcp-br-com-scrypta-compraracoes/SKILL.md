# br.com.scrypta/compraracoes

Catálogo de 130 produtos em 7 categorias e 4 planos — servido via Scrypta.

Hosted MCP server `https://scrypta.com.br/mcp/compraracoes`, listed in the official MCP registry as `br.com.scrypta/compraracoes`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Buscar Produtos** (`tools.compraracoes_buscar_produtos.get`): Busca produtos no catálogo. Aceita filtros combinados: termo no nome, categoria, faixa de preço e apenas em estoque. Retorna lista paginada com nomes, preços e URLs.
- **Listar Categorias** (`tools.compraracoes_listar_categorias.get`): Lista todas as categorias de produtos disponíveis no catálogo, com contagem por categoria.
- **Informações da Empresa** (`tools.compraracoes_info_empresa.get`): Retorna informações gerais sobre a empresa: URL, total de produtos, categorias, planos e faixa de preço.
- **Listar Planos** (`tools.compraracoes_listar_planos.get`): Lista todos os planos e assinaturas oferecidos, com preços, período (mensal/anual/trial) e descrições.
