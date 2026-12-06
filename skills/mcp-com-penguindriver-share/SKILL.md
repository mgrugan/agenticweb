# 好片分享排行榜

好片分享排行榜：台灣網友分享的熱門影片與貼文日週月年排行。台灣繁體中文 MCP 工具。

Hosted MCP server `https://share.penguindriver.com/mcp`, listed in the official MCP registry as `com.penguindriver/share`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **取得台灣網友分享的熱門影片與貼文排行榜** (`tools.share_get_rankings.get`): 取得台灣網友分享的熱門影片與貼文排行榜（YouTube、Instagram、Facebook、X、TikTok、Threads）。period：day 日榜、week 週榜、month 月榜、year 年榜。分數 = 推×3 + 留言×2 + 觀看÷10。
- **列出最新分享的影片與貼文** (`tools.share_list_new_shares.get`): 列出最新分享的影片與貼文。
- **用關鍵字搜尋網友分享的影片與貼文** (`tools.share_search_shares.search`): 用關鍵字搜尋網友分享的影片與貼文（標題、說明、原作者）。
- **取得全站分享數、會員數、推數與各平台分布** (`tools.share_get_share_stats.get`): 取得全站分享數、會員數、推數與各平台分布。
