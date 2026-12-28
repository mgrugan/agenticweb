# GoodStar Chinese Astrology

BaZi, Zi Wei Dou Shu and Qi Zheng Si Yu charts, with a searchable encyclopedia citing the classics

Hosted MCP server `https://goodstar.app/mcp`, listed in the official MCP registry as `app.goodstar/chinese-astrology`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **每周运势 Weekly Fortune** (`tools.chinese_astrology_weekly_fortune.get`): 依周次取七政四余的每周运势，返回起止日期、本周星象、命宫运势与命元星运势。命宫运势按十二命宫写工作、财运、感情、健康等，文中的命主指命宫主，即命宫所在之支的主星；命元星运势按命元星写，命元星昼生取命度所在宿的主星，夜生取身度所在宿的主星。命宫与命元星须先以 qizheng_chart 工具排出，命宫并非生日星座。该周未发布的，返回 published 为 false。查询每周运势以此工具为准。 Returns the Qi Zheng Si Yu weekly forecast with its start and end dates: planetary events, forecasts for the twelve life palaces (work, money, love, health), and forecasts by origin star (命元星). The life palace and origin star come from the qizheng_chart tool; the life palace is not the Sun sign. If no forecast exists for that week, published is false. Use this tool for this week's or next week's fo
- **搜索命理百科 Search GoodStar** (`tools.chinese_astrology_search.search`): 在 GoodStar 命理百科与古籍数表中搜索七政四余、八字及紫微斗数的文章、古籍原文与出处，返回标题、网址及相关正文。全文以 fetch 工具读取。 Searches the GoodStar encyclopedia and classical text tables on Qi Zheng Si Yu, BaZi (Four Pillars) and Zi Wei Dou Shu. Returns titles, URLs and matching passages with their sources. Queries in Chinese match best. The fetch tool returns the full text.
