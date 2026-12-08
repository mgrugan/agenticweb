# DMCommerce

Search products, sizes, stock and shipping quotes at Brazilian online stores that run on DMCommerce

Hosted MCP server `https://commerce.designmaster.com.br/mcp`, listed in the official MCP registry as `br.com.designmaster/dmcommerce`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find a store** (`finance.dmcommerce_find_store.search`): Find online stores in Brazil that sell on DMCommerce, by store name or by what they sell (e.g. "jeans", "suplementos", "acessórios 4x4"). Leave query empty to list every store. Returns up to 20 stores with their website and main categories.
- **Search products** (`finance.dmcommerce_search_products.search`): Search products for sale in DMCommerce stores (Brazil), across every store or in one store. Returns up to 10 products with price in BRL, whether it is in stock, the store and the product link.
