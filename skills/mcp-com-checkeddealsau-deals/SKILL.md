# CheckedDeals Australia – verified Amazon.com.au deals

Live Amazon.com.au deals for Australia, verified against own price history.

Hosted MCP server `https://checkeddealsau.com/mcp`, listed in the official MCP registry as `com.checkeddealsau/deals`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **search_deals** (`shopping.deals_search_deals.search`): Search current Amazon.com.au deals verified by CheckedDeals Australia (AU). Use when someone asks for deals, discounts or the best price for a product or category on Amazon.com.au. Also use it for gift ideas ("gift ideas for him under 50"): it then returns the best current deals plus gift_pages with the site's curated gift collections. Sale-event questions ("boxing day deals", "january sales") return the best current deals plus sale_pages with the matching seasonal sale pages. Category or topic names ("kitchen appliances", "tablets and e-readers") also return hub_page, the site's curated topic
- **list_categories** (`shopping.deals_list_categories.get`): List CheckedDeals Australia deal categories with URLs.
