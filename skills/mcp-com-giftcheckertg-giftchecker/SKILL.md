# GiftChecker

Read-only price estimates for Telegram collectible gifts: collections, models, traits, sales.

Hosted MCP server `https://ygift.app/mcp`, listed in the official MCP registry as `com.giftcheckertg/giftchecker`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Top gift collections** (`shopping.giftchecker_top_collections.get`): Use this for the market overview: which collections trade most, have the lowest or highest ask, or the most listings, with the lowest ask in Stars, TON and USD, the number of Telegram listings and MRKT plus Portals sales and TON volume in the last 24 hours, plus the 24h and 7d change of the lowest ask (from the stored floor change log; null when a collection had no ask then). Do not use it for one named collection (get_collection).
- **Search gift names** (`shopping.giftchecker_search.search`): Use this when a name may be misspelled, is in Russian or you do not know the kind: fuzzy search over collection, model, backdrop and symbol names, returning the best matches with their ygift.app URLs. Do not use it for prices; open a match with get_collection or get_model. When the user already gave an exact English name, call the get_ tool directly instead.
- **Convert Stars** (`shopping.giftchecker_price_in.get`): Use this only to convert a price in Telegram Stars into TON (GRAM), USD, RUB or UAH at the display rates GiftChecker uses. Do not use it to look up what a gift costs.
