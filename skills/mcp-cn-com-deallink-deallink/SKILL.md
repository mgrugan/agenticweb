# 睿桥DealLink

Free China SME transfer and M&A matching platform. Public listings searchable without login.

Hosted MCP server `https://deallink.com.cn/.well-known/mcp`, listed in the official MCP registry as `cn.com.deallink/deallink`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search public listings** (`tools.deallink_search_listings.search`): Search the same public listing cards the website shows. No login and no access token. At most 20 cards per page. Each card includes https://deallink.com.cn/d/{code} and the public title, industry, location, and asking price. Revenue is included only when the public card already shows it. No phone or email. Revenue, profitability, and ownership filters are not available. 不登录即可搜索网站上的公开项目。每页最多 20 条。每条含项目链接，以及公开的标题、行业、地区和挂牌价。营收仅在公开卡片已展示时返回。不返回电话或邮箱。营收、盈利和股权筛选不可用。
- **Search businesses** (`tools.deallink_search_businesses.search`): Same search as search_listings. Use either name. 与 search_listings 相同，两个名称都可以。
- **Get industry categories** (`tools.deallink_get_industry_categories.get`): The industry list the website already uses, with each category and its sub-industries. No login. 网站正在使用的行业列表，含大类和子行业。无需登录。
