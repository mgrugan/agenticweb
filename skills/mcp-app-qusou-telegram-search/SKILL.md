# QuSou Telegram Search & Intelligence

Search 288K+ Telegram channels & 54.9M+ posts with 14 read-only tools: trends, risk, leads & spread.

Hosted MCP server `https://qusou.app/mcp`, listed in the official MCP registry as `app.qusou/telegram-search`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **search_telegram_posts** (`search.telegram_search_search_telegram_posts.search`): Full-text search across 62.4M+ indexed public Telegram posts (news, AI tools, netdisk shares, tutorials, Web3). Supports time-window filtering (since_hours), single-channel scoping, media type, and pagination. Counts toward 100 free calls/day/IP; 1 credit via x402/API key after that.
- **search_telegram_channels** (`search.telegram_search_search_telegram_channels.search`): Search clean public Telegram channels, groups, and bots by keyword, language, and subscriber count. Counts toward 100 free calls/day/IP; 1 credit via x402/API key after that.
- **get_daily_board** (`search.telegram_search_get_daily_board.get`): Read today's deduplicated Telegram daily digest or one of 6 vertical resource boards (movies, ai-github, software, ebooks, quark-pan, web3) in clean Markdown. 1 credit past free tier.
- **get_alpha_radar** (`search.telegram_search_get_alpha_radar.get`): Real-time breakout scanner across clean Telegram channels: surfacing surging $TICKER symbols, EVM contract addresses, and trending AI GitHub repositories with cross-channel deduplication. Costs 3 credits past free tier.
- **semantic_search_posts** (`search.telegram_search_semantic_search_posts.search`): Natural-language vector semantic search (BAAI/bge-small-zh-v1.5 over pgvector) across 586K+ high-value Chinese Telegram posts — finds relevant discussions even without exact keyword overlap. Costs 2 credits past free tier.
