# Lupinha

Shopee Brazil product search in Portuguese, ranked by AI fit to the request, with today's price.

Hosted MCP server `https://lupinha.com.br/mcp/registro`, listed in the official MCP registry as `br.com.lupinha/lupinha`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Ofertas que baixaram de verdade** (`shopping.lupinha_ofertas_de_verdade.get`): Só os produtos que hoje estão no menor preço dos últimos 30 dias e pelo menos 15% abaixo do que costumam custar, pelo histórico diário da Lupinha (a queda que só desfaz uma subida fica de fora), com a mediana à vista. Filtra por tipo de produto e teto. / Real price drops today in Brazil, checked against Lupinha's daily price history. Read-only.
- **Cupons de desconto** (`shopping.lupinha_cupons_de_desconto.get`): Os cupons de desconto valendo hoje que as próprias lojas mandam à Lupinha (código, desconto, compra mínima, validade e regras), com a página do cupom. Sem loja, a lista de lojas com cupom. / Discount codes valid today at Brazilian stores. Read-only.
