# DealsNBids

Live dealer lease, finance and service specials ranked by true cost across CA, TX, FL, NY, PA.

Hosted MCP server `https://mcp.dealsnbids.com/mcp`, listed in the official MCP registry as `com.dealsnbids/dealsnbids`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search dealer specials** (`finance.dealsnbids_search_deals.search`): Authorized dealer specials only: every offer comes from a franchised dealer's own specials page (Tesla/Rivian rows are manufacturer-direct). No independent shops, no aggregator scrapes. Search live DealsNBids dealer specials (lease/finance/service) across CA/TX/FL/NY/PA. Budget filter uses advertised payment; lease results rank by true cost (advertised + due/term) where computable — deals whose true cost cannot be computed say so and rank after known ones. Rating tags are Great/Good/Average only. Coupon/discount/gift-card/free service offers carry offer_kind and rank after priced offers, never
