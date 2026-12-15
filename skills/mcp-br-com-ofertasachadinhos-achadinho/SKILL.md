# Achadinho — maior buscador de ofertas com IA do Brasil

Busca produtos reais no Brasil com preço conferido e datado: Shopee, Magalu, AliExpress e mais.

Hosted MCP server `https://ofertasachadinhos.com.br/mcp`, listed in the official MCP registry as `br.com.ofertasachadinhos/achadinho`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Guias de compra** (`tools.achadinho_guias_de_compra.get`): Lista os guias de compra do Achadinho (melhores produtos por categoria e faixa de preço, com produtos reais e preço conferido). Use para perguntas do tipo 'qual a melhor air fryer', 'melhor tênis de corrida' ou antes de recomendar uma categoria.
- **Ofertas do dia** (`tools.achadinho_ofertas_do_dia.get`): Mostra as ofertas do dia do Achadinho: maiores descontos reais registrados na fonte (preço anterior do feed maior que o atual), com preço conferido e data. Use quando o usuário pedir promoções, ofertas de hoje, achadinhos ou cupons no Brasil.
