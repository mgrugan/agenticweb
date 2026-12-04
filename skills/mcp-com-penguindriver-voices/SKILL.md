# 真人意見站

真人意見站：真人心得與評價討論。台灣繁體中文 MCP 工具。

Hosted MCP server `https://voices.penguindriver.com/mcp`, listed in the official MCP registry as `com.penguindriver/voices`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **搜尋真人寫的意見與使用經驗** (`tools.voices_search_human_opinions.search`): 搜尋真人寫的意見與使用經驗（非 AI 生成）：台灣網友心得 + PTT、Hacker News、Stack Exchange、Lemmy 討論，每則附可信度；before_chatgpt=true 只回傳 2022-11-30 前的內容。中文查詢會自動翻譯。
- **取得熱門主題的真人意見整理** (`tools.voices_get_topic_opinions.get`): 取得熱門主題的真人意見整理。主題 slug：mechanical-keyboard(機械鍵盤)、laptop(筆電推薦)、headphones(耳機)、robot-vacuum(掃地機器人)、air-purifier(空氣清淨機)、dehumidifier(除濕機)、espresso-machine(咖啡機)、mattress(床墊)、smartphone(手機換機)、monitor(螢幕推薦)、cold-wallet(冷錢包)、crypto-exchange(加密貨幣交易所)、index-fund(指數型 ETF)、dividend-investing(存股與配息)、credit-card(信用卡回饋)、buy-vs-rent(買房還是租房)、remote-work(遠端工作)、learn-programming(自學程式)、career-change(轉職)、burnout(工作倦怠)、learn-english(學英文)、side-hustle(斜槓副業)、electric-scooter(電動機車)、ev-car(電動車)、japan-travel(日本自由行)、cheap-flights(便宜機票)、road-bike(公路車)、running-shoes(跑鞋)、home-workout(居家健身)、sleep(睡眠品質)、parenting-screen-time(小
- **列出台灣真人使用心得** (`tools.voices_list_taiwan_posts.get`): 列出台灣真人使用心得（有真人驗證、AI 文字標示、讀者投票），可篩主題與只看像真人的。
- **檢查一段文字的 AI 生成特徵** (`tools.voices_check_ai_text.get`): 檢查一段文字的 AI 生成特徵（常用語、排版、個人經驗用語、句長一致性），回傳 0～1 分數。僅供參考。
