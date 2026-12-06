# Biterminal

Cited Bitcoin news, a market brief, and price, fee, hashrate and halving data for AI agents.

Hosted MCP server `https://biterminal.rendrr.app/functions/mcp`, listed in the official MCP registry as `app.rendrr/biterminal`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **latest_digest** (`shopping.biterminal_latest_digest.get`): The latest Biterminal Bitcoin digest (daily by default): title, URL, summary and full markdown.
- **search_stories** (`shopping.biterminal_search_stories.search`): Search Biterminal Bitcoin stories by keywords. All words must appear. Returns title, URL, date, sentiment and a short summary.
- **sentiment** (`shopping.biterminal_sentiment.get`): Bullish / bearish / neutral split of Biterminal Bitcoin stories over a window, with top categories.
- **stats** (`shopping.biterminal_stats.get`): Biterminal activity counts, numbers only (no content, ids or emails): community contributions by status (approved, pending, rejected), endorsements by status, searches (distinct queries searched today UTC and in the last 7 days, plus totals), alerts, and confirmed digest subscribers. Cached up to 60s.
- **get_latest_news** (`shopping.biterminal_get_latest_news.get`): Latest Bitcoin stories, most widely covered first (distinct outlets), with source links, outlet count, sentiment label and a short summary. Information only.
- **get_market_snapshot** (`shopping.biterminal_get_market_snapshot.get`): Bitcoin price and network snapshot: BTC/USD with 24h change, fees in sat/vB, mempool, block height, hashrate, difficulty adjustment, halving countdown, Fear & Greed. Free public sources (Coinbase Exchange, mempool.space, Alternative.me), cached 60 s.
