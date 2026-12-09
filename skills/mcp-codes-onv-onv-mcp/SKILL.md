# codes.onv/onv-mcp

量化策略回测、组合配置与多交易所执行（14 家通道）

Hosted MCP server `https://onv.codes/mcp`, listed in the official MCP registry as `codes.onv/onv-mcp`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **查询实时行情** (`tools.onv_mcp_platform_market_ticker.get`): 【行情】查询标的实时行情 ticker。参数 symbol 为交易标的（如 BTCUSDT，可选，缺省返回全部）。（cost: free）
- **搜索交易标的** (`tools.onv_mcp_platform_symbol_search.search`): 【行情】搜索平台支持的交易标的（币种/交易对）。参数 query 为关键词如 BTC。（cost: free）
- **策略市场列表** (`tools.onv_mcp_platform_list_agents.get`): 【策略】列出平台上已发布的公开 AI 助理（策略），可按能力过滤与分页。参数 capabilities 可选（如 dex/defi）。（cost: free）
- **查询订阅套餐** (`tools.onv_mcp_platform_plans.get`): 【账户与额度】查询平台订阅套餐列表（免费/付费 tier 与价格）。无需参数。（cost: free）
