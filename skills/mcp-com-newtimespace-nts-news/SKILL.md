# NewTimeSpace News

Search financial news, stock events, ETF updates, and market news from NewTimeSpace.

Hosted MCP server `https://mcp.newtimespace.com/mcp`, listed in the official MCP registry as `com.newtimespace/nts-news`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **搜索新闻列表** (`finance.nts_news_search_articles.search`): 搜索并检索 NewTimeSpace（新时空）发布的财经、科技、新股、ETF、出海等新闻资讯。 用途：查询最新资讯清单，或按主体 / 关键词、分类、日期区间检索文章。默认仅返回【核心摘要与元数据】以节省上下文 Token；如需完整正文，先取得 article_id 再调用 get_article_detail，或将 include_content 设为 true。 【query 使用指南】 - 只传最核心的单个主体词（如“小米”“英伟达”），不要传逻辑运算符或多词（勿传“小米 AND 财报”或“小米 财报”）。 - query 会同时匹配标题与摘要。若用户问“最新动态 / 近期新闻”，保持 query 为空、page=1 即可。 【category 使用指南】 - 分类须与 language 配对、精确匹配且区分大小写；zh-cn 示例：财经、新股、ETF、科技、出海、新时空研究院、财经FAQ（仅供示意，实际以服务端为准）。 - 若不确定当前语言的合法分类：先随便传一个占位分类（如 category="_"），服务端不会报错，而会在 warnings 中回吐该语言下的【权威分类清单】，再据此重填 category 重试即可。 【日期区间】 - 用 start_date / end_date（YYYY-MM-DD）限定发布时间范围；只填其一表示开区间（如仅 start_date 表示
