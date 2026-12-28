# ObraAberta

Read-only MCP tools for public works, builders, ratings, timelines and nearby services in Brazil.

Hosted MCP server `https://obraaberta.com.br/mcp`, listed in the official MCP registry as `br.com.obraaberta/obraaberta`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Buscar empreendimentos** (`tools.obraaberta_search_projects.search`): Busca empreendimentos publicados na ObraAberta por texto, cidade, estado, status, faixa de preço, dormitórios e amenidades. Somente dados públicos.
- **Empreendimentos por raio** (`tools.obraaberta_find_projects_nearby.search`): Lista empreendimentos publicados dentro de um raio a partir de uma latitude e longitude. Somente obras com coordenada registrada.
- **Listar construtoras** (`tools.obraaberta_list_builders.get`): Lista construtoras e incorporadoras do diretório público da ObraAberta. Não retorna dados cadastrais internos nem contatos pessoais.
- **Fontes públicas e limitações** (`tools.obraaberta_get_public_sources.get`): Lista as fontes públicas usadas pela ObraAberta, com a natureza de cada uma (oficial, pública, colaborativa, OpenStreetMap) e suas limitações.
- **Disponibilidade da API pública** (`tools.obraaberta_health.get`): Verifica se a API pública da ObraAberta está disponível e qual versão responde.
- **Simular quanto consigo comprar** (`tools.obraaberta_simulate_affordability.get`): Calcula de forma educativa e determinística uma faixa aproximada de imóvel compatível com a renda familiar, entrada e poupança mensal (regra prática de 30% no SAC). Sem acesso a banco de dados.
