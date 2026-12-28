# QuSou Telegram Search & Intelligence

20 Telegram MCP tools (625K+ ch, 72M+ posts): KYT wallet trace, B2B leads, delta watch & webhooks.

Hosted MCP server `https://qusou.app/mcp`, listed in the official MCP registry as `app.qusou/telegram-search`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **search_telegram_posts** (`search.telegram_search_search_telegram_posts.search`): Full-text search across 72M+ indexed public Telegram posts (news, AI tools, netdisk shares, tutorials, Web3). Supports time-window filtering (since_hours), single-channel scoping, media type, and pagination. For TRC20/EVM/BTC wallet KYT use enrich_crypto_address; for B2B supply/demand leads use find_b2b_leads; for cursor/push monitoring use watch_keyword_delta or subscribe_watch_webhook; for multi-entity comparison use compare_entities_report. Counts toward 1,000 free calls/day/IP (Free Beta).
- **search_telegram_channels** (`search.telegram_search_search_telegram_channels.search`): Search clean public Telegram channels, groups, and bots by keyword, language, and subscriber count. Counts toward 1,000 free calls/day/IP (Free Beta); 1 credit via x402/API key after that.
- **get_daily_board** (`search.telegram_search_get_daily_board.get`): Read today's deduplicated Telegram daily digest or one of 6 vertical resource boards (movies, ai-github, software, ebooks, quark-pan, web3) in clean Markdown. 1 credit past free tier.
- **get_alpha_radar** (`search.telegram_search_get_alpha_radar.get`): Real-time breakout scanner across clean Telegram channels: surfacing surging $TICKER symbols, EVM contract addresses, and trending AI GitHub repositories with cross-channel deduplication. Costs 3 credits past free tier.
- **semantic_search_posts** (`search.telegram_search_semantic_search_posts.search`): Natural-language vector semantic search (BAAI/bge-small-zh-v1.5 over pgvector) across 615K+ high-value Chinese Telegram posts — finds relevant discussions even without exact keyword overlap. Costs 2 credits past free tier.
