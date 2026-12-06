# A Corrida dos Bairros: preço do m² por bairro

Preço do m² por bairro em 109 cidades do Brasil, nos 27 estados. Dados abertos, todo mês.

Hosted MCP server `https://corrida.metroquadrado.workers.dev/mcp`, listed in the official MCP registry as `br.com.acorridadosbairros/metro-quadrado`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Preço do m² por cidade ou bairro** (`tools.metro_quadrado_preco_m2.get`): Mediana do preço do metro quadrado numa cidade ou num bairro específico, por tipo de imóvel e por operação (venda ou aluguel). Quando o bairro é informado, também traz o imóvel típico do bairro e a comparação com a mediana da cidade.
- **Ranking de bairros por preço do m²** (`tools.metro_quadrado_ranking_bairros.get`): Lista os bairros de uma cidade ordenados pelo preço do m², do mais caro ao mais barato (ou o inverso). Serve para responder qual é o bairro mais caro ou mais barato.
- **Rendimento do aluguel (yield) por bairro** (`tools.metro_quadrado_rendimento_aluguel.get`): Rendimento bruto anual do aluguel: 12 aluguéis divididos pelo preço de venda, pelo m² mediano. Serve para responder se compensa comprar para alugar num bairro.
- **Preço do m² por faixa de tamanho do apartamento** (`tools.metro_quadrado_preco_por_metragem.get`): Preço do m² e apartamento típico por faixa de área (até 50, 50 a 70, 70 a 100, 100 a 150, acima de 150 m²), na cidade ou num bairro. Só apartamentos. Serve para comparar bairros sem misturar tamanhos: o bairro mais caro por m² muda conforme a faixa. Recorte publicado em 07/09/2026.
- **Metodologia e cobertura do índice** (`tools.metro_quadrado_metodologia.get`): Como o índice A Corrida dos Bairros é apurado, quais cidades e tipos de imóvel cobre, qual o mês da coleta e quais as limitações do número. Use quando perguntarem de onde vem o dado.
