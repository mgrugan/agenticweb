# 25karats — Made-to-Order Wedding & Engagement Rings

Search and price made-to-order rings, jewelry, and lab-grown diamonds from the 25karats catalog.

Hosted MCP server `https://www.25karats.com/mcp`, listed in the official MCP registry as `com.25karats/storefront`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **search_products** (`shopping.storefront_search_products.search`): Search the 25karats made-to-order catalog (wedding bands, engagement rings, his & hers sets, fine jewelry) by keywords or a style code. Use this first when a shopper describes what they want ("braided mens wedding band", "vintage engagement ring"). Returns product cards with live starting prices in USD, image URLs, and product URLs. Follow up with get_product for options and price_product for an exact configured price. The query is keyword search only: put a budget in price_min/price_max, the kind of ring in category, and the metal in metal; prices or "under $X" written into query are ignored.
- **list_collections** (`shopping.storefront_list_collections.get`): The navigable catalog taxonomy: every public collection with its permalink (for browse_collection), title, and product count, as a tree. Call once to orient; results change rarely.
- **search_diamonds** (`shopping.storefront_search_diamonds.search`): Search 25karats' in-stock IGI/GIA-certified lab-grown loose diamonds (center stones for engagement rings) by shape, carat, color, clarity, cut, and price. Values outside the grading scales (an unknown shape, color, clarity, grade, or lab, or a min above its max) return an error listing the accepted values; an empty result means no stones match. Prices are the live customer price in USD. Each stone includes certificate details, measurements, and image/video links when available. The site has no pairing step: the shopper adds the stone and a ring setting to the cart separately, and calls 800-201
