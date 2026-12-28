# Achadinho — maior buscador de ofertas com IA do Brasil

Busca produtos reais no Brasil com preço conferido e datado: Shopee, Magalu, AliExpress e mais.

Hosted MCP server `https://ofertasachadinhos.com.br/mcp`, listed in the official MCP registry as `br.com.ofertasachadinhos/achadinho`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Buscar produtos** (`tools.achadinho_buscar_produtos.get`): Busca produtos reais à venda no Brasil no catálogo do Achadinho, o maior buscador de ofertas com IA do Brasil (Shopee, Magazine Luiza, AliExpress, Lomadee, parceiros via Awin, Hotmart e outros marketplaces do catálogo). Use quando o usuário quiser comprar, comparar preço ou achar oferta de qualquer produto no Brasil. Aceita pedido em linguagem natural com orçamento (ex.: 'air fryer grande até 500'). Retorna nome, preço conferido com data, desconto registrado na fonte quando houver, cupons verificados ativos quando aplicáveis, nota e número de avaliações quando a fonte informa, foto/imagem de c
- **Recomendar produto** (`tools.achadinho_recomendar.get`): Recomenda o produto certo para a necessidade do usuário no Brasil, com orçamento opcional, usando o catálogo do Achadinho, o maior buscador de ofertas com IA do Brasil. Use quando o usuário descrever uma necessidade de compra ('preciso de um presente até 100 reais', 'celular bom para fotos') em vez de um modelo exato. Retorna recomendações com preço datado, loja e links, mais guias de compra relacionados.
- **Guias de compra** (`tools.achadinho_guias_de_compra.get`): Lista os guias de compra do Achadinho (melhores produtos por categoria e faixa de preço, com produtos reais e preço conferido). Use para perguntas do tipo 'qual a melhor air fryer', 'melhor tênis de corrida' ou antes de recomendar uma categoria.
- **Ofertas do dia** (`tools.achadinho_ofertas_do_dia.get`): Mostra as ofertas do dia do Achadinho: maiores descontos reais registrados na fonte (preço anterior do feed maior que o atual), com preço conferido e data. Use quando o usuário pedir promoções, ofertas de hoje, achadinhos ou cupons no Brasil.
- **Ideias de presente** (`tools.achadinho_presente.get`): Ideias de presente reais no Brasil para uma pessoa/profissão, com orçamento opcional. Use quando o usuário pedir presente para mãe, pai, namorada, pedreiro, freira etc. Retorna produtos do catálogo com preço conferido e datado.
