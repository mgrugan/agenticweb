# ITBI API · Brazil real estate values

Brazil real estate: 2.96M property transactions from city tax records (ITBI) in 6 capitals.

Hosted MCP server `https://itbisp.com/mcp`, listed in the official MCP registry as `com.itbisp/itbisp`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Buscar imóveis à venda em São Paulo** (`developer.itbisp_buscar_imoveis.get`): Busca imóveis à venda na cidade de São Paulo (apartamento, casa, comercial, terreno), deduplicados entre imobiliárias. Passe o pedido da pessoa em q, em português ('3 quartos em Pinheiros até 1,5 mi perto do metrô, com varanda'); os campos estruturados completam ou corrigem o q. Cada imóvel traz url (a ficha no itbisp.com), preço, R$/m², nivel_preco (abaixo do mercado a 30%+ acima), metrô e características. Só imóveis à venda (sem aluguel) e só na cidade de São Paulo; para preços pagos no Rio, BH, Porto Alegre, Recife ou Fortaleza, use vendas_bairro ou vendas_predio com cidade. Homes for sale 
- **Recomendar imóveis para uma pessoa (trabalho, família, metrô)** (`developer.itbisp_para_voce.get`): Ordena imóveis à venda pela rotina da pessoa: trajeto até o trabalho, distância de família ou escola, metrô, preço contra parecidos e o que ela não abre mão. Devolve nota, motivos e alertas por imóvel. Use quando citam trabalho, escola ou família ('trabalho na Faria Lima, pais em Santana, até 1,2 mi, 3 quartos'). Mande tudo em q ou os pontos com endereço. Ranks São Paulo homes for sale by the person's routine: commute, family, metro and price.
- **Bairros mais caros e mais baratos (vendas reais do ITBI)** (`developer.itbisp_ranking_bairros.get`): Ranking dos bairros pelo m² pago em 12 meses (ITBI): mais caros, mais baratos, maior alta ou queda. São Paulo por padrão (96 distritos, por zona e tipo); com cidade, os bairros de Rio de Janeiro, Belo Horizonte, Porto Alegre, Recife ou Fortaleza (só apartamentos, sem zona). Use para 'bairros mais caros', 'mais barato da zona leste'. Neighborhood ranking, São Paulo plus 5 other Brazilian capitals via cidade.
