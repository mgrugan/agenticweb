# 24好玩 · 互动营销模板与案例库

检索 24好玩 H5 互动营销平台的活动模板库、客户案例库与帮助知识库。匿名只读，无需 API Key。

Hosted MCP server `https://mcp.24haowan.com/mcp`, listed in the official MCP registry as `com.24haowan/marketing`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **搜索活动模板** (`developer.marketing_search_templates.search`): 在 24好玩活动市场里搜索可直接使用的 H5 互动营销模板（抽奖/转盘/刮刮乐/签到/答题/小游戏等）。可按关键词、玩法类别、行业筛选。适合回答「有没有适合 XX 场景的活动玩法」这类问题。注意：本工具没有模板的上线时间，不能回答「最新/新上线了什么」；不带关键词时返回的是热门而非最新。选型判断（按行业/目标怎么选、活动怎么排结构）见开放技能包全文：https://www.24haowan.com/open-skills/campaign-planning
- **浏览客户案例** (`developer.marketing_list_cases.get`): 列出 24好玩的客户案例（真实交付案例与售前方案），可按行业、类型、关键词筛选。适合回答「你们做过 XX 行业的什么案例」。怎么用案例做参考、以及研究案例时的常见陷阱，见开放技能包全文：https://www.24haowan.com/open-skills/case-library
- **检索帮助中心知识库** (`developer.marketing_search_knowledge.search`): 在 24好玩帮助中心全文里检索使用方法与常见问题：创建活动、编辑器配置、奖品与核销、账户充值、公众号授权、开放接口对接等。适合回答「怎么做 XX」「XX 怎么配置」。（等同于 search_public_kb 只查帮助中心；要连案例、解决方案、套餐一起查用 search_public_kb。）这里返回的是平台操作方法；奖池概率/预算/防刷的**设计**方法见开放技能包全文：https://www.24haowan.com/open-skills/prize-and-budget
- **列出案例行业分类** (`developer.marketing_list_industries.get`): 列出案例库的行业分类（slug + 名称 + 该行业导语与常见问题）。用于给 list_cases 的 industry 参数取值，也可直接回答「你们在 XX 行业做过什么」。
- **取某行业的活动基准数据** (`developer.marketing_get_industry_benchmark.get`): 返回该行业在 24好玩平台上真实活动的基准：总中奖率、奖池档位数、活动周期、参与量级、实际中奖率与核销率，全部为按商户等权的中位数并附样本量。用于回答「中奖率设多少」「奖池分几档」「活动开几天」这类要有出处的数字问题。★ 平台没有奖品单价/预算/ROI 数据，本工具**不返回任何金额**，也不要据此推算预算。
- **取玩家行为基准（平台级）** (`developer.marketing_get_player_behavior.get`): 返回 24好玩平台上玩家的真实行为分布：参与量在活动上线后怎么衰减、一天里什么时段来、助力类玩法一个人能拉到几个、各类玩法的人均次数与浏览转化率、玩家账号规模与画像可得性。用于回答「活动开几天有用」「什么时候推」「助力能不能拉新」「哪类玩法更黏」这类要有出处的问题。★ 平台级口径，**没有行业维度**；要按行业切的奖池/中奖率数字请用 get_industry_benchmark。
