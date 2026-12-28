# Normiz

Avaliação de imóveis pela NBR 14653: graus, Chauvenet, depreciação e redutor de ajuste do IBS/CBS

Hosted MCP server `https://normiz.com.br/mcp`, listed in the official MCP registry as `br.com.normiz/avaliacao-de-imoveis`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Grau de fundamentação na regressão** (`tools.avaliacao_de_imoveis_calcular_grau_fundamentacao.get`): Calcula o grau de fundamentação de uma avaliação por regressão linear pela NBR 14653-2 ou 14653-3: pontos item a item, soma e o que falta para o grau III. Não serve para o tratamento por fatores.
- **Amostra mínima por grau** (`tools.avaliacao_de_imoveis_calcular_amostra_minima.get`): Diz quantos dados de mercado são necessários para cada grau de fundamentação, na regressão e no tratamento por fatores.
