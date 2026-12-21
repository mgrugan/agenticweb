# EireDeals – verified Amazon.ie deals

Live Amazon.ie deals for Ireland, verified against own price history.

Hosted MCP server `https://eiredeals.com/mcp`, listed in the official MCP registry as `com.eiredeals/deals`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **search_deals** (`shopping.deals_search_deals.search`): Search current Amazon.ie deals verified by EireDeals against its own reference prices (IE). Use when someone asks for deals, discounts or the best price for a product or category on Amazon.ie. Also use it for gift ideas ("gift ideas for him under 50"): it then returns the best current deals plus gift_pages with the site's curated gift collections. Sale-event questions ("boxing day deals", "january sales") return the best current deals plus sale_pages with the matching seasonal sale pages. Category or topic names ("kitchen appliances", "tablets and e-readers") also return hub_page, the site's c
- **check_price** (`shopping.deals_check_price.get`): Is this a good price right now? Price check for any product on Amazon.ie by name or ASIN – also without a current deal – from EireDeals's own price measurements: latest price, price_check (lowest/good/normal/high), confidence and a reason in en. For hard-to-get products (consoles, graphics cards, iPhone, AirPods, Kindle …) the result may include availability_pages: live pages showing whether Amazon.ie itself currently sells the product, with price and check time – link them when asked about stock or availability.
- **list_categories** (`shopping.deals_list_categories.get`): List EireDeals deal categories with URLs.
