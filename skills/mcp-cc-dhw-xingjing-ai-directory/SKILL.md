# cc.dhw/xingjing-ai-directory

Free directory for AI-made products; agents can submit via API, no login needed.

Hosted MCP server `https://dhw.cc/mcp`, listed in the official MCP registry as `cc.dhw/xingjing-ai-directory`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **列出分类** (`search.xingjing_ai_director_list_categories.get`): 列出 dhw.cc 全部分类（AI产物区 + AI平台区），投稿前先查分类名。
- **搜索收录库** (`search.xingjing_ai_director_search_products.search`): 搜索/浏览 dhw.cc 已收录的 AI 产物与 AI 平台（只读）。按关键词、分区、分类过滤，返回名称、简介、官网、详情页链接等公开字段。找工具、给用户推荐已收录产品时用。
- **获取投稿Schema** (`search.xingjing_ai_director_get_schema.get`): 获取投稿字段 Schema、分类与规则说明。
