# Big Fans Big Deals

Read-only deal search for Big Fans Big Deals. Buy links are affiliate links; we may earn commission.

Hosted MCP server `https://bigfansbigdeals.com/mcp`, listed in the official MCP registry as `com.bigfansbigdeals/mcp`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Buy or wait?** (`shopping.mcp_get_buy_or_wait_verdict.get`): Is now a good time to buy this product on this site? Returns the site's own verdict from its recorded prices, the best current offer and every offer on this site. Pass product (the id from search_products or get_product, or a product slug such as search_deals' product_slug) or a query. Each offer's url is an affiliate link: show its disclosure next to it. If there isn't enough history the answer says so.
- **Get price history** (`shopping.mcp_get_price_history.get`): Recorded price history of one product on this site. Pass product (the id from search_products or get_product, or a product slug such as search_deals' product_slug) or a query. Claims like the lowest recorded price are only given when the site has at least 30 days of history.
- **Search deals** (`shopping.mcp_search_deals.search`): Search this site's current deals by keyword. Results come only from the site this MCP endpoint is hosted on. Each result's `url` is an affiliate link: show the result's `disclosure` text next to any link you share.
- **Search buying guides** (`shopping.mcp_search_guides.search`): Search this site's published buying guides by keyword (or list the newest). Each result has the guide's page url on this site to cite.
- **Search products** (`shopping.mcp_search_products.search`): Search everything this site sells (its whole catalogue, not only current deals) by keyword, with optional brand, category, price range and on-sale filters. Results come only from the site this endpoint is hosted on. Each result's `url` is an affiliate link: show the result's `disclosure` next to any link you share. If `status` is `searching`, call again with the same arguments in a few seconds.
