# Quartier Consultoria de Imóveis

Imóveis comerciais e residenciais em São Paulo e guias da reforma tributária na locação.

Hosted MCP server `https://www.quartierimoveis.com.br/mcp`, listed in the official MCP registry as `br.com.quartierimoveis.www/imoveis`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Buscar imóveis da Quartier** (`tools.imoveis_buscar_imoveis.get`): Busca imóveis disponíveis para alugar ou comprar em São Paulo na carteira da Quartier Consultoria de Imóveis (salas e conjuntos comerciais, lojas, andares corporativos, casas comerciais e apartamentos; forte na Av. Faria Lima). Todos os filtros são opcionais. Devolve código, título, bairro, área, preço, custo mensal e link de cada imóvel.
- **Guias de reforma tributária e locação** (`tools.imoveis_listar_guias.get`): Lista os guias da Quartier sobre a reforma tributária nos aluguéis (IBS e CBS, LC 214/2025: quem paga, pessoa física, holding, contratos antigos, crédito do locatário, calendário) e sobre locação comercial (ação renovatória, garantias, luvas, reajuste, prazo, custo de ocupação), com a resposta direta de cada um.
- **Como visitar ou falar com a Quartier** (`tools.imoveis_como_agendar_visita.get`): Canais para agendar uma visita ou falar com um consultor da Quartier. Com o código do imóvel, o link de WhatsApp já abre com ele.
