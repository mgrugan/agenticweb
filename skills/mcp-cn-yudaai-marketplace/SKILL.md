# 有搭AI 成品集市

Ready-to-use Chinese AI deliverables: prompts, workflows, Agent configs and templates, with price.

Hosted MCP server `https://yudaai.cn/mcp`, listed in the official MCP registry as `cn.yudaai/marketplace`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **检索 AI 工具档案** (`shopping.marketplace_search_tools.search`): 在 有搭AI（yudaai.cn）检索经实测的 AI 工具档案与结论。query 用用户自己的中文说法，不要翻译成英文关键词。返回工具名称、有搭分、价格类型、平台、适用场景与档案链接。
- **列出工具档案** (`shopping.marketplace_list_tools.get`): 列出当前已入库的工具档案（id、名称、一句话定位、有搭分）。档案持续补充。
- **检索平台规则与方法文档** (`shopping.marketplace_search_docs.search`): 检索有搭AI 的方法论、平台规则、常见问题等说明文档快照；query 用中文场景或问题词。
- **读取工具榜单** (`shopping.marketplace_get_rank.get`): 读取当前已发布的工具榜单期数与条目；无已发布榜单时返回空说明。
