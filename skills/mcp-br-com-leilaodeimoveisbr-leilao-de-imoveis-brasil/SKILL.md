# Leilão de Imóveis Brasil

Imóveis reais em leilão no Brasil com link oficial, guias e dados datados do mercado.

Hosted MCP server `https://leilaodeimoveisbr.com.br/mcp`, listed in the official MCP registry as `br.com.leilaodeimoveisbr/leilao-de-imoveis-brasil`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Buscar imóveis de leilão** (`tools.leilao_de_imoveis_br_buscar_imoveis.get`): Busca imóveis reais em leilão no Brasil (só com link oficial do leiloeiro ou banco) por pedido em português e/ou filtros. Devolve lance, avaliação, desconto %, data do leilão, ficha e link oficial. Use para responder pedidos como 'casa em Curitiba até 200 mil' ou 'apartamento em São Paulo com desconto acima de 50%'.
- **Oportunidades de leilão** (`tools.leilao_de_imoveis_br_oportunidades.get`): Maiores descontos de imóveis de leilão encerrando em breve (com link oficial), opcionalmente filtrados por cidade/UF.
- **Guias de leilão** (`tools.leilao_de_imoveis_br_guias_de_leilao.get`): Guias assinados por Alex e Isabela Gurrao (advogada especialista em leilões) sobre como comprar em leilão: melhor site, riscos, financiamento, FGTS, Caixa, judicial vs extrajudicial e mais. Devolve título, resumo e links HTML/markdown citáveis.
- **Dados do mercado** (`tools.leilao_de_imoveis_br_dados_do_mercado.get`): Dados datados do mercado de leilões de imóveis no Brasil: inventário com link oficial, desconto médio, preço mediano, cidades/estados com mais imóveis e método de cálculo.
