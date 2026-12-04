# BitVisual

Agent-ready print shop in Sao Paulo: catalog, official BRL quotes per m2, shipping, PIX orders.

Hosted MCP server `https://bitvisual.com.br/mcp`, listed in the official MCP registry as `br.com.bitvisual/bitvisual-mcp`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Catálogo de produtos** (`shopping.bitvisual_mcp_listar_catalogo.get`): Lista os produtos e serviços da BitVisual com modelo de preço (por m², preço fixo, por tiragem ou sob consulta), preço base, limites de medida e prazo de produção. Filtre por categoria se quiser. Só leitura: não cria nem altera nada. Produtos marcados 'sob consulta' não têm preço online — molduras, por exemplo, são sempre sob consulta.
- **Requisitos do arquivo de arte** (`shopping.bitvisual_mcp_consultar_requisitos_arte.get`): Retorna os requisitos técnicos do arquivo de impressão (formatos, resolução, cores, sangria) e como enviá-lo. Não recebe nem analisa o arquivo: só informa as regras. Use antes de criar_pedido para orientar o cliente.
