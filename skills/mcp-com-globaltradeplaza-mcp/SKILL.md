# Global Trade Plaza

Find suppliers, products and buyer requests on the Global Trade Plaza B2B marketplace.

Hosted MCP server `https://mcp.globaltradeplaza.com/mcp`, listed in the official MCP registry as `com.globaltradeplaza/mcp`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find suppliers on Global Trade Plaza** (`shopping.mcp_search_suppliers.search`): Search Global Trade Plaza for supplier companies that sell a product, optionally only in one country. Returns supplier cards (company, country, main products, member and verified badges, page link) ranked by relevance: suppliers whose listings contain every word of the query come first, then partial matches. Use for "find X suppliers", "who sells X in <country>".
- **Find products on Global Trade Plaza** (`shopping.mcp_search_products.search`): Search Global Trade Plaza product listings. Returns product cards with photo, name, supplier, price and minimum order when the supplier published them, and a page link, ranked by relevance: listings whose name contains every word of the query first, then partial matches. Use for "show me X", "price of X", "X from <country>".
