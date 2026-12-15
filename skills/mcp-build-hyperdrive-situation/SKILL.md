# Situation — Live AI & Tech News + Market Wire

Live AI & tech news from 16 primary labs and outlets, zero-politics wire, and tech stocks.

Hosted MCP server `https://situationnews.com/mcp`, listed in the official MCP registry as `build.hyperdrive/situation`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get Live AI & Tech News Feed** (`media.situation_get_situation_feed.get`): Fetch today's latest AI & tech news stories from 16 primary labs and tech outlets (The Verge AI, TechCrunch AI, OpenAI, Google AI, NVIDIA, The Decoder, Wired AI, Techmeme, Cloudflare, Hugging Face, Ars Technica, etc.). Strict zero-politics filter.
- **Get AI & Tech Live Wire** (`media.situation_get_live_wire.get`): Fetch the real-time chronological AI & Tech Live Wire: breaking updates with Pacific timestamps, top 4 summary bullets, and today's biggest moving AI/tech stock.
- **Search Live AI & Tech News** (`media.situation_search_news.search`): Search across today's live AI & tech stories by keyword, company, model name, or stock ticker.
- **Get Live AI & Tech Stocks Watchlist** (`media.situation_get_tech_stocks.get`): Fetch live regular and after-hours/pre-market quotes for the 12 core AI & tech tickers (NVDA, TSLA, AAPL, MSFT, GOOGL, META, AMZN, AMD, TSM, PLTR, NET, F) or a custom list of symbols.
- **Search Stock Symbols** (`media.situation_search_stocks.search`): Search public stocks and ETFs by ticker symbol or company name via Yahoo Finance.
- **Get What-Changed AI & Tech Digest** (`media.situation_get_change_digest.get`): Generate a source-linked Markdown briefing of what materially changed in AI, chips, big tech, or robotics within a chosen recency window (1-72 hours), paired with live extended-hours stock moves.
