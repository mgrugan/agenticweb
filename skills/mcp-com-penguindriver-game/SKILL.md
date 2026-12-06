# 遊戲發售日與預告片資料庫

遊戲發售日與預告片資料庫：新作發售日、延期消息與官方預告。台灣繁體中文 MCP 工具。

Hosted MCP server `https://game.penguindriver.com/mcp`, listed in the official MCP registry as `com.penguindriver/game`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **列出 2026–2027 重點遊戲** (`tools.game_list_games.get`): 列出 2026–2027 重點遊戲（PS5、Xbox、PC、Switch 2、手機），含公開日、發售日、狀態；可依平台、狀態、日期篩選。
- **依月份的遊戲發售行事曆** (`tools.game_release_calendar.get`): 依月份的遊戲發售行事曆，以及只公布時期、未定的作品。
- **有官方時程變更的遊戲** (`tools.game_delay_history.get`): 有官方時程變更的遊戲（延期或提前），每次變更附原始公告連結。
- **距離遊戲發售還有幾天** (`tools.game_release_countdown.get`): 距離遊戲發售還有幾天（預設 GTA VI）。
- **lookup_any_game** (`tools.game_lookup_any_game.search`): 用 Wikidata 公開資料查任何遊戲的發售日、平台、開發商、官方網站與 YouTube 影片。
