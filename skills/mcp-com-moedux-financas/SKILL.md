# Moedux — Finanças Brasileiras

Mar Vermelho, salário líquido, rescisão, FGTS e 19 cálculos. Grátis, sem cadastro.

Hosted MCP server `https://www.moedux.com/mcp`, listed in the official MCP registry as `com.moedux/financas`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **prever_mar_vermelho** (`tools.financas_prever_mar_vermelho.get`): Data do Mar Vermelho (quando o saldo chega a zero) e o próximo passo — o menor corte de Saída mensal que a evita em 12 meses — a partir de Saldo Inicial, Entrada mensal e Conta Fixa. Usa o mesmo motor de projeção do diagnóstico do Moedux e devolve um link com os valores já preenchidos. Não projeta o saldo mês a mês: para a curva mês a mês use projetar_saldo_12_meses.
- **projetar_saldo_12_meses** (`tools.financas_projetar_saldo_12_meses.get`): Use quando precisar do saldo projetado em 12 meses como uma curva mês a mês, não apenas da data do Mar Vermelho. Devolve a curva mês a mês em 12 meses, a data de risco, o menor corte de Saída mensal e um link com os valores já preenchidos, com o mesmo motor de projeção do diagnóstico do Moedux. Para só a data e o corte use prever_mar_vermelho.
