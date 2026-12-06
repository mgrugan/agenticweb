# ai.supersubject/insurance-rules-kb

Contivo 精算师：《精算制度汇编5.0》225份中国保险监管文件的检索与原文服务。已迁移至 ai.supersubject/contivo-actuary，本条目保留兼容。

Hosted MCP server `https://contivo-actuary.supersubject.ai/mcp`, listed in the official MCP registry as `ai.supersubject/insurance-rules-kb`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Contivo 精算师·检索保险监管制度文件** (`tools.insurance_rules_kb_search_rules.search`): Contivo 精算师：检索中国保险监管制度文件（精算规定、产品开发、负面清单、精算假设、偿付能力、投资管理等 13 个板块，225 份文件）。按关键词返回最相关的文件及其要点、关键数字、发文字号。⚠️ 本库为二手排版，引用条款或数字前必须回金融监管总局/中国政府网原文复核。
- **Contivo 精算师·列出制度板块** (`tools.insurance_rules_kb_list_sections.get`): Contivo 精算师：列出 13 个板块及其文件数量，并给出高频文件的速查提示。
- **Contivo 精算师·查看近期重点新规** (`tools.insurance_rules_kb_list_new_rules_2025_2026.get`): Contivo 精算师：返回 2025–2026 年的重点新规清单与关键数据线（预定利率研究值序列、生命表换版、负面清单 105 条、险资权益比例、黄金试点等），用于写选题底稿。⚠️ 其中研究值等季度数据需按最新季度重查。
- **Contivo 精算师·获取引用纪律** (`tools.insurance_rules_kb_citation_policy.get`): Contivo 精算师：返回本知识库的引用纪律与已核对的抽检结论（哪些文件与官方原文逐字一致、哪些字段需回查），写稿或对外发布前必读。
