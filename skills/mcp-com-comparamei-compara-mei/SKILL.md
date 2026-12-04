# Compara MEI: card machines, websites, e-commerce, CRM and ERP for Brazilian small businesses

Card machines, site builders, e-commerce, CRM and ERP for Brazilian MEIs, BRL prices.

Hosted MCP server `https://comparamei.com/mcp`, listed in the official MCP registry as `com.comparamei/compara-mei`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Buscar maquininha, site, loja virtual, CRM ou sistema de gestão** (`shopping.compara_mei_buscar_produtos.get`): Busca produtos para MEI e pequenas empresas no Brasil por categoria (maquininha, site, loja, crm, gestao), texto livre, uso, só grátis e preço máximo em reais. Para maquininhas devolve também taxas de débito, crédito à vista, Pix e prazo de recebimento.
- **Melhores para um uso** (`shopping.compara_mei_melhores_para.get`): Lista os produtos de uma categoria indicados para um uso (ex.: maquininha para receber na hora, loja virtual sem taxa por venda, sistema para emitir nota), do menor para o maior preço.
- **Promoções e cupons em vigor** (`shopping.compara_mei_promocoes_em_vigor.get`): Lista as promoções e cupons que estão valendo hoje, cada uma com fim, cupom, preço (quando há), data da conferência e link. Use quando o usuário perguntar por desconto, cupom ou oferta atual.
- **Categorias e usos** (`shopping.compara_mei_categorias.get`): Lista categorias, ids dos produtos, usos aceitos e data da última conferência.
