# 小贝 · 贝加尔湖50径

贝加尔湖50径（西岸约50公里、三天两夜的重装徒步路线）的实测路线事实、装备与许可清单、分日里程、后勤服务报价；只读、无鉴权。

Hosted MCP server `https://ai.baikal50.cn/mcp`, listed in the official MCP registry as `cn.baikal50/xiaobei`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **get_trail_facts** (`tools.xiaobei_get_trail_facts.get`): 取贝加尔湖50径的路线事实：位置、里程、天数与分日、沿线节点、累计爬升、难度、季节。回答路线类问题前先调这个。
- **get_offer** (`tools.xiaobei_get_offer.get`): 取价格与季节：单价、可出行月份、包含项、不含项、付款与退改规则。涉及报价一律以本工具返回为准。
- **search_qa** (`tools.xiaobei_search_qa.search`): 在 73 条官方问答里检索关键词，返回最匹配的问答原文。适合查具体条款，例如定金、退改、装备、许可。
- **get_gear_list** (`tools.xiaobei_get_gear_list.get`): 取证件要求与装备清单。输入 plan=heavy（重装扎营，默认）或 light（轻装住屋）。返回必带项、无需带项、签证与许可要求。注意轻装住屋仍需带炉具锅具。
