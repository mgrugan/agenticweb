# cloo.be: ofertas do Brasil

Ofertas das principais lojas online do Brasil: busca, em alta, categorias e cupons.

Hosted MCP server `https://cloo.be/mcp`, listed in the official MCP registry as `be.cloo/ofertas`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Pesquisar ofertas** (`tools.ofertas_search.search`): Pesquisa ofertas das principais lojas e marketplaces do Brasil por produto (ex.: "air fryer", "fone bluetooth"). Mande o nome do produto em 1 a 3 palavras; "até R$ 200" na frase vira preço máximo. Devolve id, título com preço e a página de cada oferta no cloo.be. Use fetch com o id para os detalhes.
- **Buscar ofertas com filtros** (`tools.ofertas_buscar_ofertas.get`): Busca ofertas das principais lojas e marketplaces do Brasil com filtros de preço máximo e desconto mínimo, ordenadas por relevância, mais vendidos, menor preço ou maior desconto. Cada oferta traz um id e a página dela no cloo.be (url): é lá que a pessoa vê em que loja está, o histórico de preço e o botão de compra.
- **Ofertas em alta hoje** (`tools.ofertas_ofertas_em_alta.get`): Temas em alta no Brasil hoje (tendências de busca, datas do varejo, o que os visitantes procuram) com as melhores ofertas de cada um. Bom para "o que está em promoção hoje".
- **Ofertas por categoria** (`tools.ofertas_ofertas_da_categoria.get`): Melhores ofertas de uma categoria (ex.: casa-e-decoracao, beleza, celulares-e-acessorios), por maior desconto ou mais vendidos, com preço máximo opcional.
- **Cupons de desconto válidos** (`tools.ofertas_cupons_de_desconto.get`): Cupons de desconto dos vendedores válidos agora, cada um com código, valor, compra mínima, validade e a oferta em que vale (a página do cloo.be mostra a loja). Filtro opcional por produto ou categoria. Bom para "tem cupom para X?".
