# 美食神仙籤筒

今天吃什麼？神明抽籤選料理，並從臺灣附近營業中的店家抽一間。台灣繁體中文 MCP 工具。

Hosted MCP server `https://food.penguindriver.com/mcp`, listed in the official MCP registry as `com.penguindriver/food`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **美食神仙籤筒** (`tools.food_draw_food_fortune.get`): 美食神仙籤筒：今天吃什麼？依神明、餐別、美食種類與預算抽籤，回傳原創籤詩、料理；提供臺灣座標時，另從附近營業中的店家抽一間（附 Google 地圖與 Uber Eats 連結）。
- **列出 Uber Eats 常見的美食種類** (`tools.food_list_food_categories.get`): 列出 Uber Eats 常見的美食種類（台式早餐、便當、牛肉麵、火鍋、拉麵、手搖飲…），可依餐別與總預算篩選，附一般價格帶。
- **列出 10 位臺灣知名廟宇主神** (`tools.food_list_deities.get`): 列出 10 位臺灣知名廟宇主神（媽祖、關聖帝君、土地公、月老、文昌帝君、觀音、保生大帝、玄天上帝、城隍爺、財神）與各自的美食風格。
