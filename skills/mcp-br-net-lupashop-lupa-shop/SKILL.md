# Lupa Shop

Brazilian price comparator: lowest price across Shopee, Mercado Livre, Amazon and 130+ stores (BRL).

Hosted MCP server `https://lupashop.net.br/mcp`, listed in the official MCP registry as `br.net.lupashop/lupa-shop`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **ofertas_do_dia** (`shopping.lupa_shop_ofertas_do_dia.get`): Ofertas com desconto REAL de hoje (desconto informado pela própria loja, nunca inventado), da Shopee e de lojas parceiras. Filtra por categoria e preço máximo. Use para "promoções de hoje", "ofertas de eletrônicos", "achadinhos até R$ 50".
- **baixou_hoje** (`shopping.lupa_shop_baixou_hoje.get`): Produtos de LOJAS OFICIAIS (Nike, adidas, Mizuno, Olympikus, KaBuM!, Posthaus) que BAIXARAM DE PREÇO desde ontem: queda real medida pela Lupa (preço de ontem x hoje), nada estimado. Use para "o que baixou de preço hoje", "tênis Nike mais barato hoje", "promoção real".
