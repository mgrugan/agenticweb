# CriptoNoticias Brasil

Notícias cripto do Brasil (pt-BR) com N fontes e citação pronta. Brazilian crypto news, cited.

Hosted MCP server `https://www.criptonoticias.com.br/mcp`, listed in the official MCP registry as `br.com.criptonoticias/noticias`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Últimas histórias** (`finance.noticias_ultimas_historias.get`): Últimas histórias de cripto no Brasil (pt-BR), da mais nova para a mais antiga. Cada história agrupa a mesma notícia de vários veículos e traz «N fontes», resumo, datas e o bloco citacao (texto + link para citar). Use para «o que aconteceu hoje». Filtro opcional por tag (tópico ou ativo: Bitcoin, Ethereum, Brasil, Mercados, Política e Regulação). Exemplos: «O que aconteceu hoje com cripto no Brasil?» · «Últimas notícias de regulação» English: Latest Brazilian crypto stories, newest first, each grouped from N outlets, with a ready citation (text + link). Use for 'what's new today'; optional tag
- **Buscar** (`finance.noticias_buscar.get`): Busca histórias por palavra-chave no título, resumo, tópicos e ativos (termos em português funcionam melhor). Devolve as mais recentes com «N fontes» e link para citar. Exemplos: «Notícias sobre o Drex» · «O que se sabe do ataque ao Mercado Bitcoin?» English: Keyword search over Brazilian crypto stories (Portuguese terms work best), newest first, with citation links. Example: «Brazil bitcoin ETF news»
- **Listar temas** (`finance.noticias_listar_temas.get`): Casos em desenvolvimento (vários dias e várias histórias), como hacks, processos e regulações, ativos ou arquivados nos últimos 30 dias, com resumo, envolvidos e países. Exemplos: «Quais casos de cripto estão em aberto no Brasil?» · «Temas arquivados do mês» English: Developing multi-day cases (hacks, lawsuits, regulation), active or archived, with summary, people/companies and countries. Example: «Which crypto cases are still developing?»
