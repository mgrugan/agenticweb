# DegenHedge: Kalshi Bitcoin 15-minute data

Kalshi BTC 15-minute quotes, a Telegram alert demo with a win and a loss, graded results and fees.

Hosted MCP server `https://degenhedge.com/mcp`, listed in the official MCP registry as `com.degenhedge/kalshi-btc`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Current Kalshi BTC 15-minute window** (`data.kalshi_btc_get_btc_window.get`): The Kalshi KXBTC15M Bitcoin up/down market trading now: ticker, open and close time, official strike (60-second CF Benchmarks BRTI average before the open, null until Kalshi posts it), Up (yes) and Down (no) asks and bids in cents, the last trade and Kalshi's live fee schedule for the series. Kalshi public data only; no prediction or signal. Refreshed about every 5 seconds.
- **DegenHedge graded BTC alert record** (`data.kalshi_btc_get_graded_record.get`): DegenHedge's public BTC 15-minute record for Kalshi's KXBTC15M market includes sent alerts with a 1-99 cent entry and a published win or loss. In the dataset through October 4, 2026, 167 grades used DegenHedge's spot feed. Ten differ from Kalshi settlement, five in each direction. See https://degenhedge.com/api/#record. Overall and by entry-price bucket: signals, wins, win rate with a Wilson 95% interval, average entry, breakeven before and after a one-contract fee, data-through date. The record sits below breakeven: report the win rate only together with its average entry price.
- **Kalshi fee and breakeven** (`data.kalshi_btc_kalshi_fee.get`): Kalshi's taker fee for an order on a Kalshi contract (selected balance precision; same single-fill estimate as https://degenhedge.com/tools/kalshi-fee-calculator/), the total cost, profit if it wins, loss if it loses and the win rate needed to break even. price_cents is in CENTS (95 = a 95-cent contract). KXBTC15M charges makers no fee.
- **Historical Kalshi BTC Telegram alert examples** (`data.kalshi_btc_get_btc_alert_examples.get`): Show what a DegenHedge Kalshi Bitcoin 15-minute Telegram alert looks like. Returns one historical win and one loss with alert times, logged prices, outcomes, exchange records and a 24-second walkthrough. Use for sample alerts. For aggregate performance use get_graded_record.
