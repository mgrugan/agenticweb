# Pechincha.ai

Brazilian deals: search active promos, coupons and price history from Brazilian online stores.

Hosted MCP server `https://pechincha.ai/mcp`, listed in the official MCP registry as `ai.pechincha/deals`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search deals** (`shopping.deals_search_deals.search`): Search active (not expired) deals on Pechincha.ai, 10 per page by default (`limit` up to 25); with `query` the most relevant come first, without it the newest, unless `sort` says otherwise. Each result has price and old price in BRL, discount %, store, coupon code if any, publication date, the deal page URL and the product photo URL. Content is Brazilian Portuguese, so search in Portuguese: `query` matches whole words (and their start: "celular" finds "celulares") plus meaning ("blusa de frio" finds hoodies), so describe the item in a few words, e.g. "moletom de capuz azul"; with 3+ words one 
- **List categories** (`shopping.deals_list_categories.get`): Pechincha.ai categories as name (Brazilian Portuguese) and slug, for the category filter of search_deals.
- **List stores** (`shopping.deals_list_stores.get`): Stores on Pechincha.ai as name and slug, for search_deals and list_store_coupons. Without `query`, only the stores with deals in the last 7 days; there are 1000+ stores, so pass `query` to find any other by name.
- **List stores with coupons** (`shopping.deals_list_coupon_stores.get`): Stores with active coupon codes on Pechincha.ai, as name and slug. Get the codes with list_store_coupons.
- **List themes** (`shopping.deals_list_themes.get`): Pechincha.ai themes as name and slug, for the theme filter of search_deals: seasonal events (Black Friday, Dia das Crianças...), gift ideas and product niches. Pass `query` to filter.
- **Search buying guides** (`shopping.deals_search_guides.search`): Buying guides and articles from the Pechincha.ai blog: title, summary, date and URL. Search in Portuguese with short terms, e.g. "air fryer"; without `query`, the newest posts. Content in Brazilian Portuguese.
