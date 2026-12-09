# Family Fishin Website Discovery

Read-only search of FamilyFishin.com articles, pages, products, prices, stock, and variations.

Hosted MCP server `https://mcp.familyfishin.com/mcp`, listed in the official MCP registry as `com.familyfishin.mcp/site-discovery`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Discover the Family Fishin Website** (`finance.site_discovery_discover_site.get`): Browse or search the whole public Family Fishin website in one call: published articles, WordPress pages (shipping, refunds, privacy, about) and visible products. With no query it lists recently modified public content. Use it for broad or mixed-type requests; use search_articles or search_products when you need only one type, or answer_public_question for a free-text question. Strictly read-only: no editing, admin data, carts or orders.
- **Search Family Fishin Articles** (`finance.site_discovery_search_articles.search`): Find published Family Fishin fishing articles by topic or question (articles only, ranked best first). Returns summaries, IDs, slugs and canonical URLs; call get_article to read one in full before citing it. For cited passages that answer a question use search_fishing_knowledge; for tackle use search_products. A search that is not about fishing returns no results.
- **Search Family Fishin Products** (`finance.site_discovery_search_products.search`): Find Family Fishin tackle by product name, lure type, color, size or fishing use (ranked best first). Returns product summaries, prices and product-page links; call get_product for full options, variations and current stock. A comparison such as 'ribbed trout worm vs wax worm' returns both products. For articles use search_articles. Read-only; cannot place orders.
