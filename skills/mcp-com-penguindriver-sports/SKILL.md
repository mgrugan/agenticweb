# 台灣運動賽事日程

台灣運動賽事日程：中職、MLB、NBA、TPBL、亞運、世界12強、奧運的日期與台灣轉播，每筆附官方出處。

Hosted MCP server `https://sports.penguindriver.com/mcp`, listed in the official MCP registry as `com.penguindriver/sports`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **列出台灣關注的 2026–2028 運動賽事** (`tools.sports_list_sports_events.get`): 列出台灣關注的 2026–2028 運動賽事（中職、MLB、NBA、TPBL、亞運、世界 12 強、奧運等），含日期、地點、狀態、台灣轉播；可依項目、狀態、日期篩選。
- **依月份列出各賽事的開幕、決賽與關鍵日期** (`tools.sports_sports_calendar.get`): 依月份列出各賽事的開幕、決賽與關鍵日期。
- **某一天起幾天內進行中的賽事與重要日期** (`tools.sports_whats_on.get`): 某一天起幾天內進行中的賽事與重要日期（預設今天起 7 天，台灣時間）。
- **賽事在台灣的電視與網路轉播平台** (`tools.sports_taiwan_broadcast.get`): 賽事在台灣的電視與網路轉播平台（亞運、中職等），附來源。
- **距離賽事開始還有幾天** (`tools.sports_event_countdown.get`): 距離賽事開始還有幾天（預設 2027 世界 12 強）。
