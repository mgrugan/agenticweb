# 搜尋引擎與 AI 爬蟲工具箱

搜尋引擎與 AI 爬蟲工具箱：搜尋指令、爬蟲驗證、收錄與 AEO 健檢。台灣繁體中文 MCP 工具。

Hosted MCP server `https://seo.penguindriver.com/mcp`, listed in the official MCP registry as `com.penguindriver/seo`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **build_search_urls** (`tools.seo_build_search_urls.search`): 一次產生 Google、Bing、Yahoo 奇摩、百度、YouTube 的進階搜尋網址（關鍵字、完全符合、排除字、限定網站、檔案類型、時間）。
- **搜尋指令** (`tools.seo_search_operators.search`): 搜尋指令（site:、filetype:、intitle:、before: 等）在 Google、Bing、Yahoo、百度的支援對照與已失效指令。
- **產生 robots.txt** (`tools.seo_generate_robots_txt.get`): 產生 robots.txt：allow_all、block_training（封鎖 AI 訓練保留搜尋）、block_all_ai、block_all，可加不抓路徑與 Sitemap。
- **AI 與搜尋引擎爬蟲 User-Agent 名單** (`tools.seo_ai_crawler_list.get`): AI 與搜尋引擎爬蟲 User-Agent 名單：業者、用途、是否遵守 robots.txt、官方 IP 清單。
- **檢查 YouTube 章節時間碼** (`tools.seo_youtube_seo_check.get`): 檢查 YouTube 章節時間碼（0:00 起、至少 3 段、每段 10 秒）與標題、說明、標籤、主題標籤數量上限。
- **台灣與全球搜尋引擎市佔率** (`tools.seo_search_engine_market_share.search`): 台灣與全球搜尋引擎市佔率（Google、Bing、Yahoo、百度等，StatCounter 最新月份）。
