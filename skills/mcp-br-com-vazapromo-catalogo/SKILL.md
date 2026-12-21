# VazaPromo

Busque ofertas por modelo e orçamento em reais. Compare preços vigentes, lojas e condições.

Hosted MCP server `https://vazapromo.com.br/mcp`, listed in the official MCP registry as `br.com.vazapromo/catalogo`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Buscar ofertas** (`tools.catalogo_buscar_ofertas.get`): Busca ofertas vigentes no VazaPromo (Brasil, preços em reais). Use quando alguém procurar promoção, desconto, cupom ou o preço atual de um produto. Use categoria para o tipo de produto e termo para o modelo solicitado. Com orçamento, informe precoMaximo em reais. A busca traz ofertas vigentes dentro desse teto, com as condições do preço.
- **Listar categorias** (`tools.catalogo_listar_categorias.get`): Categorias do VazaPromo com o slug e a quantidade de ofertas listadas, para filtrar buscar_ofertas.
