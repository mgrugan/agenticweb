# Rentu: imóveis compactos à venda

Imóveis compactos à venda em Florianópolis e outras cidades: busca, mercado e financiamento.

Hosted MCP server `https://rentu.com.br/api/mcp`, listed in the official MCP registry as `br.com.rentu/imoveis`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Buscar imóveis à venda** (`tools.imoveis_buscar_imoveis.get`): Busca imóveis à venda na Rentu com os mesmos filtros da página /comprar (status, cidade, bairro, preço, parcela, tipologia, área, condomínio). Devolve resumo de cada imóvel com preço e link do anúncio. Use quando a pessoa quer ver opções à venda; para um código já conhecido, use detalhe_imovel.
- **Bairros com diagnóstico de faturamento baseado em dados** (`tools.imoveis_listar_bairros_estimativa.get`): Cidades e bairros com diagnóstico de faturamento baseado em dados publicado, com período e fonte, para usar em estimar_faturamento_mercado e comparar_configuracoes. Use antes delas para saber onde há número; devolve cada cidade com seus bairros.
- **Lançamentos à venda** (`tools.imoveis_listar_lancamentos.get`): Empreendimentos em lançamento publicados na Rentu, com entrega, construtora (ou, no lugar dela, nota_obra: a frase sobre quem estrutura e quem constrói o prédio), faixa de área, preço inicial e unidades. Use quando a pessoa pergunta por imóveis na planta; devolve cada empreendimento com as unidades à venda.
