# PumpFYI

pump.fun fee quotes, cheapest place to trade, coin checks, referral facts, site search. Read-only.

Hosted MCP server `https://pumpfyi.com/mcp`, listed in the official MCP registry as `com.pumpfyi/mcp`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **pump.fun trade fee quote** (`places.mcp_fee_quote.get`): The full fee stack for one trade of a pump.fun coin on one surface: the pump.fun pool fees (creator + protocol + LP) for the coin's stage and market-cap tier, the 0.45%/0.40% Platform Fee when trading in the pump.fun app, and the trading app's own fee. Returns each line in percent and USD, totals with and without a referral link, and optionally the buy-and-sell round trip. Excludes Solana network fees, priority fees and slippage.
- **Cheapest surface for a pump.fun trade** (`places.mcp_route_cost.get`): Prices one trade of a pump.fun coin on every surface PumpFYI tracks (pump.fun app, Terminal, Axiom, GMGN, fomo, Photon, Telegram bots, Phantom, Jupiter), sorted by total fee, with or without each surface's documented referral discount. Surfaces that don't publish their fee are listed separately with the part we can state. Ranking is by cost alone, never by referral payouts.
- **pump.fun and trading-app referral facts** (`places.mcp_get_referral_info.get`): What a referral link documents for the trader (e.g. pump.fun: 0.40% Platform Fee instead of 0.45%; Axiom: 10% off), what the program pays the referrer, the source of the benefit, and the PumpFYI link. Pass venue (default "pump-fun") or "all". Every valid pump.fun code gives the same 0.40%.
- **Search PumpFYI** (`places.mcp_search_site.search`): Find PumpFYI pages (fees, guides, explainers, where-to-trade pages, comparisons, datasets, news) for a question or keyword. Returns titles, one-line summaries and URLs; read the page for its dated short answer.
