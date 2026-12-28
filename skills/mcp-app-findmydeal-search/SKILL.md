# FindMyDeal

Search today's deals and partner store links in 13 countries. Read-only. Links may earn commission.

Hosted MCP server `https://findmydeal.app/mcp`, listed in the official MCP registry as `app.findmydeal/search`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search live deals** (`shopping.search_search_verified_deals.search`): Search live community-sourced deals across 13 countries (uk, au, nz, us, ca, ie, de, fr, es, nl, pl, mx, in), plus partner store comparison links (may earn an affiliate commission). Beside each price, priceNote says when this price was seen, or that it was not checked and when the listing was last seen; repeat it. A deal link can open a search at another shop: outUrlNote says where it leads, so repeat it beside the link. A was-price or percentage off is returned only when our own recorded shop price history supports it. Read-only.
- **Today's and festive deals** (`shopping.search_get_festive_and_daily_deals.get`): Retrieve the active worldwide festive shopping event (Black Friday, Cyber Monday, Christmas, Boxing Day, Diwali, Lunar New Year, EOFY, Prime Day, 11.11), weekday deal theme, time-of-day theme, our pages for them, and partner store links. It lists no single deals and no prices. Read-only.
- **Compare partner stores** (`shopping.search_compare_partner_stores.get`): Return country-aware partner store search and daily-deal page links (AliExpress, AliExpress SuperDeals; eBay and eBay Daily Deals only while the eBay partner programme is on) for a product query. Links go through https://findmydeal.app/api/out and may earn an affiliate commission. Read-only.
