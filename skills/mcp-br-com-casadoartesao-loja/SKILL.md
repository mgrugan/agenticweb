# Casa do Artesão

Loja Casa do Artesão: moldes de silicone, busca, frete, carrinho e pedido (PIX ou cartão).

Hosted MCP server `https://www.casadoartesao.com.br/api/v1/agent/mcp/`, listed in the official MCP registry as `br.com.casadoartesao/loja`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Informações da loja** (`tools.loja_get_store_info.get`): O que é a Casa do Artesão e suas políticas: envio e frete grátis, trocas e devoluções, formas de pagamento, horário de atendimento, contatos, endereço da loja física e como comprar pelo assistente. Use antes de responder dúvidas sobre a loja.
- **Categorias** (`tools.loja_list_categories.get`): Árvore de categorias da loja (nome, slug, link e quantidade de produtos). Passe o slug em search_products para listar ou filtrar uma categoria.
