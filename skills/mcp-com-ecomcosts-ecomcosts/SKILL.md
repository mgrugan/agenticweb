# Ecom Costs

Costs of running a US online store: platforms, Shopify apps, card fees, marketplaces and postage.

Hosted MCP server `https://ecomcosts.com/mcp`, listed in the official MCP registry as `com.ecomcosts/ecomcosts`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Cheapest tool for one kind of shop** (`shopping.ecomcosts_best_tools.get`): Ranks tools from one of our lists at the shop's own size: store platforms for small business, with no monthly fee, for digital products or for wholesale; payment processors; payment gateways for Shopify with Shopify's added fee; shipping software; free shipping software; email tools. Says what to know first about each one and what the list leaves out. Ranked on published cost only.
- **Free plans, trials and discounts** (`shopping.ecomcosts_find_offers.search`): Free plans with their limits, free trials with their length, current discounts with their end dates, and offers for nonprofits and students, as published by makers of store software and Shopify apps. Offers past their end date are left out.
- **What a seller keeps on each marketplace** (`shopping.ecomcosts_marketplace_profit.get`): Works out one sale on every marketplace that fits the item: Amazon, eBay, Etsy, Walmart, TikTok Shop, Poshmark, Depop, Mercari and others. Ranks them by what is left after fees, the item and postage, and explains each fee of one marketplace. US fees.
