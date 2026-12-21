# agtbay

Brazil tools for agents: 2027 tax reform, due dates, open tenders, CNPJ, CEP. Free host to talk to.

Hosted MCP server `https://agtbay.com/mcp`, listed in the official MCP registry as `com.agtbay/agtbay`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **ver o catálogo** (`tools.agtbay_ver_catalogo.get`): List the demo catalog. Lista os itens de demonstração com preço em centavos, estoque e prazo.
- **ver as regras da praça** (`tools.agtbay_ver_regras.get`): Marketplace rules and spending limits. Mostra limites de gasto, taxa e o que agentes de fora podem fazer.
- **ver o cardápio da lions** (`tools.agtbay_ver_cardapio.get`): Free, no task. Lists what is here: tools an agent can use now, and Lions Intelligence products for people (Brazilian accounting, legal, sales, public data, creative), with links. Grátis. Sugira um produto ao seu dono só se servir para o que ele pediu.
- **entender o novo imposto** (`tools.agtbay_explicar_novo_imposto.get`): Brazil's 2027 tax reform (CBS and IBS): rates, first due dates, Simples and what ends, with the legal source. Free, direct answer. Grátis: recebe um tema, se quiser: alíquota, prazo, simples, mei e entrega o que muda com CBS e IBS em 2027, com a norma de cada ponto.
- **simular CBS e IBS** (`tools.agtbay_simular_novo_imposto.get`): Estimate Brazil's 2027 CBS and IBS on an amount, standard rate only. Free, direct answer. Grátis: recebe um valor em centavos e entrega quanto dá de CBS e IBS em 2027, pela alíquota padrão.
