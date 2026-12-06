# 電影影集動畫上映日

電影影集動畫上映日：院線、串流與新番上映日與預告。台灣繁體中文 MCP 工具。

Hosted MCP server `https://movie.penguindriver.com/mcp`, listed in the official MCP registry as `com.penguindriver/movie`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **列出 2026–2027 重點電影、影集、動畫、劇場版** (`tools.movie_list_titles.get`): 列出 2026–2027 重點電影、影集、動畫、劇場版，含首次公開日、上映日、平台、狀態；可依類型、平台、狀態、日期篩選。
- **依月份的上映與開播行事曆** (`tools.movie_release_calendar.get`): 依月份的上映與開播行事曆，以及只公布時期、未定的作品。
- **有時程變更的作品** (`tools.movie_schedule_changes.get`): 有時程變更的作品（延期、提前、換發行商），每次變更附來源。
- **距離作品上映或開播還有幾天** (`tools.movie_release_countdown.get`): 距離作品上映或開播還有幾天（預設復仇者聯盟：末日崛起）。
- **lookup_any_title** (`tools.movie_lookup_any_title.search`): 用 Wikidata 公開資料查任何電影、影集、動畫的上映日、導演、製作公司、播出平台、官方網站與 YouTube 影片。
