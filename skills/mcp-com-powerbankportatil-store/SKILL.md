# PowerBankPortatil Store

Shop magnetic MagSafe/Qi2 power banks: live EUR prices, stock, phone compatibility, shipping.

Hosted MCP server `https://powerbankportatil.com/mcp`, listed in the official MCP registry as `com.powerbankportatil/store`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search products** (`shopping.store_search_products.search`): Search the PowerBankPortatil catalog (magnetic MagSafe-compatible power banks and magnetic phone cases). Returns name, price in EUR, stock, slug and URL of each match. All filters are optional; no filter returns the whole catalog.
- **Shipping, returns and warranty** (`shopping.store_get_store_policies.get`): Shipping prices, delivery time, returns, warranty and payment methods of the store (same rules as the checkout).
