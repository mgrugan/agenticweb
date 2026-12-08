# Garimpo Público

Licitações públicas abertas do Brasil (PNCP): busca, detalhes, órgãos e preço de referência.

Hosted MCP server `https://garimpopublico.com.br/mcp`, listed in the official MCP registry as `br.com.garimpopublico/garimpo`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Buscar licitações abertas** (`tools.garimpo_buscar_licitacoes.get`): Lista licitações públicas de saúde abertas no Brasil (dados do PNCP). Filtre por estado (uf), categoria e palavra (texto). Devolve até 20 itens com link do edital original e, quando existe, o link da página da licitação no Garimpo Público.
- **Números gerais das licitações** (`tools.garimpo_numeros_gerais.get`): Volume de licitações de saúde publicadas por semana no Brasil (desde a data de início), por categoria e os itens mais comprados. Com uf, inclui também as semanas daquele estado.
