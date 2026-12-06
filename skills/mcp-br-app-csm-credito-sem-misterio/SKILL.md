# CSM | Crédito Sem Mistério

Brazilian mortgage and property-backed loan estimates and reference rates. No sign-up.

Hosted MCP server `https://csm.app.br/api/mcp`, listed in the official MCP registry as `br.app.csm/credito-sem-misterio`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Consultar taxas referenciais de financiamento por banco** (`tools.credito_sem_misterio_consultar_taxas_referenciais.get`): Faixas de taxa efetiva ao ano de financiamento imobiliário no Brasil, no sistema SAC, por banco e tipo de imóvel (residencial e comercial), com indexador, limites de financiamento e prazo, e as datas de vigência e de conferência, lidas do mesmo catálogo do simulador da CSM | Crédito Sem Mistério. Sem parâmetros. Somente leitura: não gera registro de estimativa. Não calcula parcela nem renda. O que não é: não é aprovação de crédito, não é taxa prometida e não é simulação personalizada. A ordem dos bancos é fixa (alfabética entre os bancos pelos quais a CSM contrata, depois a referência) e não é
- **Consultar condições do crédito com garantia de imóvel** (`tools.credito_sem_misterio_consultar_condicoes_credito.get`): Condições de referência do empréstimo com garantia de imóvel por instituição: taxa de juros ao mês, CET de referência ao mês, regime de atualização (pré-fixado ou IPCA), prazos, percentual máximo do imóvel, valor mínimo, tipos de imóvel aceitos e a data de vigência. Todas as condições vigentes do catálogo da CSM | Crédito Sem Mistério. Sem parâmetros. Somente leitura: não gera registro de estimativa. Não calcula parcela nem renda. O que não é: não é aprovação de crédito, não é taxa prometida, não é valor liberado e não é simulação personalizada. A resposta separa a taxa de juros ao mês, o CET 
