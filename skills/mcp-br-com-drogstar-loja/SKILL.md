# Drogstar Farmácia Online

Farmácia online de Fortaleza (CE): busca produtos, calcula o frete e fecha pedido com PIX.

Hosted MCP server `https://www.drogstar.com.br/mcp`, listed in the official MCP registry as `br.com.drogstar/loja`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **search_products** (`tools.loja_search_products.search`): Search the Drogstar catalog (Brazilian online pharmacy) by product name, active ingredient, brand or EAN barcode. Returns in-stock products with real prices in BRL, quantity deals ("leve mais, pague menos"), prescription flags and product URLs. Tip: Portuguese terms work best (e.g. "dipirona 1g", "protetor solar fps 50").
- **store_info** (`tools.loja_store_info.get`): Store policies: who sells (legal entities), delivery regions and fees, free shipping thresholds, payment methods, prescription rules, returns, and contact.
