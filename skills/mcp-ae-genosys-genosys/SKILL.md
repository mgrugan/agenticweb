# GENOSYS UAE

Shop GENOSYS Korean skincare in the UAE from chat: find products, AED prices, order and pay.

Hosted MCP server `https://genosys.ae/mcp`, listed in the official MCP registry as `ae.genosys/genosys`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search GENOSYS products** (`shopping.genosys_search_products.search`): Search the live GENOSYS UAE catalog (Korean professional skincare, haircare, devices, beauty boxes). Use for any "what do you have for..." question. Accepts plain language in English, Russian or Arabic, plus optional filters. Returns name, price in AED (VAT included), size, stock, concerns and the product link.
- **Recommend a GENOSYS routine** (`shopping.genosys_recommend_routine.get`): Ranked product picks for a shopper's skin type and concerns, the same scoring as the skin quiz on genosys.ae. Use when someone describes their skin and asks what to use.
- **List GENOSYS categories** (`shopping.genosys_list_categories.get`): All product categories and skin concerns in the live catalog, with product counts. Use to orient before searching.
- **GENOSYS store information** (`shopping.genosys_store_info.get`): Delivery areas, times and fees, payment methods, returns, contact (WhatsApp, email), apps and policies for GENOSYS UAE.
- **Search GENOSYS** (`shopping.genosys_search.search`): Search GENOSYS products and skincare articles. Returns ids to pass to fetch. ("product:<id>" for products, "blog:<slug>" for articles.)
