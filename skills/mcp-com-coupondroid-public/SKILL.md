# Coupondroid USA

Live coupons, promo codes and deals from online shops in the United States. Read-only, no login.

Hosted MCP server `https://coupondroid.com/mcp/public`, listed in the official MCP registry as `com.coupondroid/public`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **About this site** (`tools.public_site_info.get`): What this coupon site is: name, country, language, currency, how many shops and live offers it publishes, its main pages, and the sister sites for other countries. Call it first.
- **Search shops** (`tools.public_search_shops.search`): Shops (merchants) on this site that have live coupons or offers, by name and/or category, with how many live offers each has. Without filters, the shops with most offers first.
- **List live coupons** (`tools.public_list_coupons.get`): Live coupons and offers on this site, across shops or filtered by shop, category or kind. Sorted by `featured` (exclusive and top first, default), `newest` or `ending_soon`. Each coupon `url` reveals the code on the site.
- **List categories** (`tools.public_list_categories.get`): The shop categories of this site (fashion, electronics, travel…), with their page on the site. Use a `slug` to filter `search_shops` or `list_coupons`.
- **List sales events** (`tools.public_list_events.get`): Current and upcoming sales events and campaign pages on this site (Black Friday, CyberDay, Hot Sale, seasonal pages…), with their dates and page.
