# Papyras Coupons

Live coupon codes for 9,500+ stores: conditions, end dates, verification and shopper reports.

Hosted MCP server `https://papyrascoupons.com/mcp`, listed in the official MCP registry as `com.papyrascoupons/coupons`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search stores** (`tools.coupons_search_stores.search`): Search the stores that currently have live offers, by name or domain. Use it when the store name is unclear or to compare country versions of a store.
- **Today’s top product deals** (`tools.coupons_todays_top_deals.get`): Real products on sale today (US stores, prices in USD), from the stores' own product feeds, with the store's live code next to each one when it has one. Ordered for the current shopping season (Black Friday, Cyber Monday, Christmas, Memorial Day...): what sells best in that season comes first. Use it when a user wants deal ideas, gift ideas or "what's on sale" rather than a code for one store. Optional category filter. Prices change quickly; tell the user to check the final price at the store.
- **Best final price for a product** (`tools.coupons_find_best_price.search`): Find a product (by words such as "dyson v8 vacuum", or by its GTIN/UPC/EAN) in the US stores' own product feeds and get, for each store that sells it, the price, the codes and sales that apply to it, and the final price after the best code. Every promotion says whether it applies (certain | likely | basket = needs a bigger basket | may_apply = vague terms) and why. A final price after a code is given only when the terms clearly cover this item at this price; otherwise the listed price is the final price. Every number carries its evidence: which feed it came from, when the catalog was built, an
- **Themed offer collection** (`tools.coupons_get_collection.get`): Live offers for a theme or shopping event, one per store first: e.g. black-friday, cyber-monday, christmas-deals, free-shipping-codes, new-customer-discounts, buy-one-get-one, verified-codes, ending-soon, todays-best-deals.
