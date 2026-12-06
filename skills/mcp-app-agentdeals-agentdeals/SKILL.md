# AgentDeals

One-stop US price search: compare Amazon, Walmart, Target, Best Buy & 160+ stores in one call

Hosted MCP server `https://agentdeals.app/mcp`, listed in the official MCP registry as `app.agentdeals/agentdeals`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search products** (`shopping.agentdeals_search_products.search`): One-stop price comparison: search Amazon, Walmart, Target, Best Buy, Costco, Sam's Club, Lowe's, Kohl's, Macy's, Newegg, B&H, Adorama, Micro Center, Staples and 150+ more US stores in one call and get the lowest current price per product. Use for any shopping, price-check or Black Friday / Cyber Monday deal question. Use natural language ("65 inch tv under 600"); filters override anything parsed from the query. Returns up to limit (max 24, default 5) results per page (page 1-10; response has total and next_page; next_page may be set when more results can be fetched, and requesting it may take 
- **Get category comparison** (`shopping.agentdeals_get_comparison.get`): Get a curated, regularly refreshed price comparison for a popular category. Default sort is relevance; use sort=price_asc for cheapest first. Prices are USD. Give the user best.buy_url (a link we may earn a commission on; disclose that). as_of says how fresh each price is.
- **Get current deals** (`shopping.agentdeals_get_deals.get`): Get today's biggest discounts across all categories and stores (good for Black Friday / Cyber Monday deal questions) (default sort=discount, list price required). Returns up to `limit` (max 24, default 5) per page (page 1-10). Prices are USD. Give the user best.buy_url (a link we may earn a commission on; disclose that). as_of says how fresh each price is.
