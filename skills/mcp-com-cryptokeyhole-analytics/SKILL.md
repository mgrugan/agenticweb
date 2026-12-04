# CryptoKeyhole

Read-only market and on-chain data for Bitcoin, Ethereum and more; on-chain from our own nodes.

Hosted MCP server `https://cryptokeyhole.com/api/v1/mcp`, listed in the official MCP registry as `com.cryptokeyhole/analytics`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Liquidation map** (`data.analytics_get_liquidation_map.get`): Where leveraged Bitcoin or Ethereum futures positions would be liquidated right now: CryptoKeyhole's live liquidation map, estimated by 0.5% price band from 15% below to 15% above the price, with the largest long and short clusters, the totals within 5% and the map's measured accuracy. Redrawn every five minutes. Covers BTC and ETH.
- **Liquidations, funding and open interest** (`data.analytics_get_derivatives_snapshot.get`): The derivatives picture for Bitcoin or Ethereum now: futures liquidations in the last 24 hours (longs and shorts, hour by hour, and the total for every coin covered), the funding rate averaged across venues by open interest, total open interest with its 24-hour change, and the next options expiry's max pain.
- **ETH/BTC ratio** (`data.analytics_get_eth_btc_ratio.get`): Ether priced in bitcoin: the ETH/BTC ratio now with its 30-day change, 200-day average and all-time high close, and its change between two UTC days when dates are given, from CryptoKeyhole's own hourly price indexes (daily closes since August 2015).
- **Bitcoin support levels** (`data.analytics_get_support_levels.get`): Where Bitcoin's price stands against the levels traders watch: the 200-day, 200-week and 1-year averages, the bull market support band, the Pi Cycle Bottom line, the realized price and the power-law lines, each with its distance from the price.
- **Exchange reserves** (`data.analytics_get_exchange_reserves.get`): Coins CryptoKeyhole can see on chain at each exchange that publishes its addresses (proof of reserves): bitcoin, ether and stablecoins in US dollars, net flows over 24 hours and 7 days, and open flags such as unusual outflows or paused withdrawals. Leave exchange out for every covered exchange.
- **ETF flows** (`data.analytics_get_etf_flows.get`): Daily net flows of the US spot ETFs of one coin (or of every coin together with ALL), from the issuers' own daily files: the latest day, the largest fund that day, the last 5 and 30 trading days and total holdings.
