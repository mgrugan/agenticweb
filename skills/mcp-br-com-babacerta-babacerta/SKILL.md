# Babá Certa

Encontre babás por cidade e calcule o custo da contratação e o salário líquido no Brasil.

Hosted MCP server `https://plugin.babacerta.com.br/claude/mcp`, listed in the official MCP registry as `br.com.babacerta/babacerta`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Calcular custo de contratação** (`tools.babacerta_calcular_custo_baba.get`): Calcula o custo mensal e anual estimado de contratação doméstica com salário bruto e transporte informados. Aceita UF sem salarioBruto para calcular um exemplo com a referência estadual vigente na tabela do site. Retorna fontes e premissas; a estimativa não é proposta salarial nem substitui convenção coletiva.
