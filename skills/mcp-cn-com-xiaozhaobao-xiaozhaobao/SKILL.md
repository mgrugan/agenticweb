# 校招宝 · 中国校园招聘岗位数据

中国校园招聘（秋招/春招/实习/提前批）在招岗位、企业档案、投递截止与求职攻略数据。免 API Key、免注册、只读。

Hosted MCP server `https://xiaozhaobao.com.cn/mcp`, listed in the official MCP registry as `cn.com.xiaozhaobao/xiaozhaobao`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **检索校招岗位** (`developer.xiaozhaobao_search_campus_jobs.search`): 检索中国校园招聘在招岗位（秋招/春招/实习/提前批），可按城市、批次、学历、届别、关键词、行业、企业类型筛选。当用户询问「有哪些校招岗位」「某城市/某方向/某公司在招什么」「本科能投哪些」时使用。返回岗位列表，每条含校招宝站内详情页链接。
- **即将截止的岗位** (`developer.xiaozhaobao_list_urgent_deadlines.get`): 列出最近就要截止投递的校招岗位（按截止日期升序）。这是校招里最高频也最焦虑的问题，当用户问「有什么快截止的」「哪些岗位马上不能投了」时使用。返回的 days_left 由服务端按北京时间算好，请直接采用，不要自行推算日期。
- **数据概览** (`developer.xiaozhaobao_get_stats.get`): 获取校招宝数据体量概览：在招岗位数、招聘企业数、覆盖地区数、求职攻略数、题库量、薪资记录数。当用户问「有多少校招岗位」「数据全不全」或你需要说明数据边界时使用。
- **笔试考情（考什么 · 几套卷 · 可溯源卷还是模拟卷）** (`developer.xiaozhaobao_get_exam_insights.get`): 查询某家企业或某个考试板块的校园招聘笔试考情：笔试总题量、题型构成排名、历年笔试卷清单（含年份与岗位方向）、可溯源卷与模拟卷的构成。当用户问「XX 笔试考什么」「XX 笔试题型有哪些」「XX 有没有历年仿真练习卷」「银行/电网/运营商笔试难在哪」「国考/事业单位/教师资格笔试考什么」时使用。注意：本工具只提供统计层面的考情，**不提供具体题目与答案**；用户要做题或看解析，请引导其访问返回的站内链接。
