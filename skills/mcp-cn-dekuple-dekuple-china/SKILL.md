# Dekuple China

Dekuple China (digital marketing & GEO agency): services, insights, open jobs, enquiries.

Hosted MCP server `https://www.dekuple.cn/mcp`, listed in the official MCP registry as `cn.dekuple/dekuple-china`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **about_dekuple** (`tools.dekuple_china_about_dekuple.get`): Who Dékuple China is: company, group, offices, contact, and the list of services with links. 公司介绍：主体、集团、地址、联系方式和全部服务列表。
- **search_insights** (`tools.dekuple_china_search_insights.search`): Search Dékuple China's Insights articles (GEO, AI search, SEO/SEM, SCRM, WeChat, China platforms). Returns the best matches with summary and link; read one with get_insight. 搜索洞察文章，返回标题、摘要和链接。
- **list_open_jobs** (`tools.dekuple_china_list_open_jobs.get`): Open positions at Dékuple China with the main facts and the link to apply. 在招职位。
- **china_llm_sources** (`tools.dekuple_china_china_llm_sources.get`): Which websites Chinese LLMs (DeepSeek, Doubao, Qwen, Tencent Yuanbao) actually cite in their answers, by industry and platform: the share of each source type (brand sites, trade media, portals, social, e-commerce, academic, government) and the 20 most-cited third-party sites. First-hand data from Dékuple China's own query runs (tens of thousands of citations), useful for GEO: where to publish so Chinese AI answers cite you. 中文大模型（DeepSeek、豆包、千问、元宝）回答时实际引用哪些网站：按行业和平台看来源类型占比和引用最多的 20 个第三方网站。
- **china_search_suggestions** (`tools.dekuple_china_china_search_suggestions.search`): What Chinese users actually type around a keyword: the search-box dropdown suggestions (下拉词) that Baidu, Douyin, Xiaohongshu and Zhihu show for it, collected daily by Dékuple China's crawler since May 2026. Use it to understand user intent and long-tail questions per platform, and to write GEO prompts or content that match how people search in China. If the exact keyword was never crawled, returns stored suggestions that contain it. 中国用户围绕某个词实际搜什么：百度、抖音、小红书、知乎的搜索下拉词（Dékuple China 每日抓取）。
- **check_availability** (`tools.dekuple_china_check_availability.get`): Open 1-hour meeting slots with the Dékuple China team (Shanghai time), within the next 3 weeks. Dates are YYYY-MM-DD; leave them empty for the whole window. The answer includes today's date and the dates of next week's Mon-Fri, so you can turn "next Tuesday" into a date. Then call book_meeting. 查询可预约的会议时段（上海时间，1 小时一档，未来 3 周内）；结果附带今天和下周一到周五的日期。
