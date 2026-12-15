# Radar Baixou

Brazilian price tracker: price history, real-discount verdict, today's deals and coupons. No login.

Hosted MCP server `https://radarbaixou.com.br/mcp`, listed in the official MCP registry as `br.com.radarbaixou/radar-baixou`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Buscar produtos no Radar Baixou** (`shopping.radar_baixou_buscar_produtos.get`): Busca produtos no catálogo do Radar Baixou (consoles, jogos, celulares, TVs, notebooks, casa e linha branca — ar-condicionado, geladeira, máquina de lavar, lava e seca, fogão, micro-ondas —, cama, mesa e banho — jogo de lençol, edredom, travesseiro, toalhas, panelas —, moda — calça jogger, legging, tênis de academia, camiseta, chinelo —, calor e verão — ar-condicionado, ventilador, climatizador, circulador, bebedouro, cervejeira, caixa térmica, piscina, protetor solar, boné; termo "calor" ou "verão" lista todos —, gift cards…) e devolve o preço de agora no Brasil (Mercado Livre, KaBuM! e outra
- **Ofertas de hoje com desconto real** (`shopping.radar_baixou_ofertas_hoje.get`): Lista as melhores ofertas de agora com desconto REAL: 15% ou mais abaixo do preço mais comum dos últimos 30 dias na mesma loja (ou do riscado do próprio Mercado Livre conferido) ou no menor preço já visto. Mesma lista de radarbaixou.com.br/ofertas-hoje. Filtro opcional por categoria: consoles, jogos, acessórios, celulares, tvs, notebooks, pc gamer, casa, linha branca, calor (ou verão), cama mesa e banho, moda, gift card (ou um tipo/palavra, ex.: "air fryer", "ar condicionado", "geladeira").
- **Cupons ativos conferidos** (`shopping.radar_baixou_cupons_ativos.get`): Cupons de desconto ativos e conferidos pelo Radar Baixou (Mercado Livre, Amazon, KaBuM!, Americanas), com código, regra (mínimo, teto), validade e o link que abre a loja. Filtro opcional por loja.
