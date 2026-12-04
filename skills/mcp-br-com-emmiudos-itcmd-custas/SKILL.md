# Em miúdos: ITCMD e custas (Brasil)

Brazilian ITCMD estate tax, court fees and probate cost; every answer cites law, article, link, date

Hosted MCP server `https://api.emmiudos.com.br/mcp`, listed in the official MCP registry as `br.com.emmiudos/itcmd-custas`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Cobertura: estados e tribunais com dado conferido** (`media.itcmd_custas_cobertura.get`): Lista o que este servidor cobre: os estados com ITCMD conferido e, para cada Tribunal de Justiça, os itens de custas aceitos em calcular_custas, com o nome legível de cada item em "custas_itens", e os estados com custo de inventário em cartório em "inventario". Use antes de calcular, quando não souber se o estado ou o tribunal está coberto ou qual "item" passar. Não traz alíquotas nem valores.
- **Alíquotas do ITCMD de um estado** (`media.itcmd_custas_aliquotas_itcmd.get`): Devolve a tabela de alíquotas do ITCMD (ITCD em alguns estados) de UM estado: faixas em reais para herança e para doação, modo de cálculo e isenções por valor. Use quando a pergunta for sobre a alíquota ou a tabela, sem um valor para calcular. Um estado por chamada; não existe consulta de todos os estados de uma vez. Não cobre isenções que dependem de condição (parentesco, tipo de bem), multa nem juros. Traz "pagina_para_pessoas": a calculadora do estado no navegador, com a mesma fonte, para indicar a quem fez a pergunta. A resposta traz "fonte" (lei, artigo, link oficial, data de conferência)
