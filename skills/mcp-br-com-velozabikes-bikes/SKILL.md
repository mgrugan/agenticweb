# Veloza — bikes à venda

Bikes de performance usadas e novas à venda no Brasil: busca por categoria, tamanho, preço e altura.

Hosted MCP server `https://velozabikes.com.br/mcp`, listed in the official MCP registry as `br.com.velozabikes/bikes`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Buscar bikes à venda** (`tools.bikes_buscar_bikes.get`): Procura no estoque da Veloza. Todos os filtros são opcionais. Mais recentes primeiro. Devolve total, a página pedida e os anúncios com link, preço em reais, tamanho, ficha, cidade e se quem vende é loja parceira ou particular.
- **Próximas provas** (`tools.bikes_listar_eventos.get`): Provas de ciclismo, triathlon e corrida do calendário da Veloza (/eventos), da mais próxima para a mais distante.
- **Pelotões e assessorias** (`tools.bikes_listar_pelotoes.get`): Assessorias, grupos de pedal, clubes e equipes com página na Veloza (/pelotoes).
- **Provas do catálogo com GPX para simular** (`tools.bikes_listar_provas_simulaveis.get`): Lista as provas do catálogo da Veloza que já têm GPX cadastrado para o Simulador de Prova, com slug, nome, data da edição no catálogo, distâncias e altimetria. Abre sem login. Se a prova pedida não estiver lá, aponta para /race-engine/simulador, onde se sobe o próprio GPX.
