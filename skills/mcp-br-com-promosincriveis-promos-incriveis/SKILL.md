# Promos Incríveis

Cupons e ofertas de Shopee, Mercado Livre, AliExpress, Amazon e Shein. Só leitura, sem login.

Hosted MCP server `https://mcp.promosincriveis.com.br/mcp`, listed in the official MCP registry as `br.com.promosincriveis/promos-incriveis`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Cupons ativos por loja** (`tools.promos_incriveis_cupons.get`): Os 10 cupons ativos mais recentes de uma loja, com código, tipo e valor do desconto, pedido mínimo, desconto máximo, condições, validade e link. Filtre pela necessidade do usuário (valor do carrinho, categoria, validade).
- **Ofertas por loja e critério** (`tools.promos_incriveis_ofertas.get`): Até 10 ofertas ativas, com título, preço, preço anterior, desconto, cupom aplicável, se é o menor preço já registrado, página e link. Critérios: 'recentes' (as mais novas), 'maior_desconto' (maior desconto nos últimos 7 dias), 'menor_preco_historico' (preço atual igual ao menor já registrado). Sem 'loja', considera todas.
