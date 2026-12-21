# Canton Venues

Live Canton Network DEX data: prices, best execution across venues, exit cost, premiums. No key.

Hosted MCP server `https://cantonvenues.com/mcp`, listed in the official MCP registry as `com.cantonvenues/canton-venues`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Canton DEX market overview** (`data.canton_venues_market_overview.get`): Canton DEX market right now: CC price and CC's own 24h volume on each DEX (null where a venue publishes no volume), spot volume per venue we read, Canton's TVL for the day named, top movers, the largest premiums to global prices, and the latest alerts.
- **List Canton DEX tokens** (`data.canton_venues_list_tokens.get`): Every token on Canton DEXes with price, 24h/7d change, liquidity and volume. sort_by: liquidity, volume, change_24h, change_7d or premium.
- **Canton premium to global prices** (`data.canton_venues_premiums.get`): How far Canton DEX prices sit from outside markets: CBTC vs BTC, cETH vs ETH, eXAU and eXAG vs gold and silver spot (while the spot market trades), CC vs global CC, and every stablecoin vs $1. kind: all, reference or peg.
- **Cross-venue spreads** (`data.canton_venues_spreads.get`): Buy-on-one-venue, sell-on-the-other round trips at their best size, after each venue's network fee: `cost_cc` per route, `swap_cost_cc` per venue (Cantex and OneSwap their own quotes, checked against our trades; Tradecraft, Temple, Kora and Rocky none per trade; Pool Party and Edel assumed at 1.5 CC). A trip through an order book in dollars (via=usd) also pays the CC/USDCx leg of each pool side. `clears` is true when one nets at least $0.50.
- **Recent alerts** (`data.canton_venues_alerts.get`): Alerts fired on Canton DEXes: stablecoin peg breaks, premiums over 1%, hourly moves over 5%, and spreads that clear their costs. Newest last.
- **Liquidity pools** (`data.canton_venues_pools.get`): CC pools on every AMM (Cantex, Tradecraft, OneSwap, Pool Party) with liquidity, 24h volume where the venue publishes it, fee and LP fee APR from the last 24 hours of volume; a pool whose reserves have stood still while its price left the market carries `not_trading_since`. sort_by: tvl, volume or apr.
