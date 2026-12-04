# Korea Court Auction (법원 경매 예상 낙찰가)

Korean court auction homes: search items, predicted winning bid, sale stats, similar sold cases.

Hosted MCP server `https://auction.intoperson.com/mcp`, listed in the official MCP registry as `com.intoperson.auction/court-auction`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search items** (`search.court_auction_search_items.search`): List upcoming court-auction items by words or conditions, sorted by sale day, chance or discount. Use this when: someone wants a list of items to browse or page through. 구독 없이는 사건번호·법원·종류·지역·매각일·감정가·최저가·유찰·링크만, 예상 낙찰가·범위·낙찰 가능성·위험 신호는 구독해야 열립니다.
- **Sale statistics by area** (`search.court_auction_get_auction_stats.get`): Court-auction sale statistics from the court's sale results (residential, no shares): how many sold, the median and 10-90% range of sale price ÷ appraisal and the median number of failed rounds, for a 시·군·구, its 시·도 and the whole country (or every 시·도 when no place is given). Use this when: the person asks what share of the appraisal items usually sell for in a place. 누구나 쓸 수 있습니다.
