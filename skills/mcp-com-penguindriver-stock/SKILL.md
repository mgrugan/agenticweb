# 台股題材與高股息

台股題材與高股息：AI 題材股與高股息 ETF 資料。台灣繁體中文 MCP 工具。

Hosted MCP server `https://stock.penguindriver.com/mcp`, listed in the official MCP registry as `com.penguindriver/stock`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **列出台股四個 AI 題材** (`tools.stock_list_stock_themes.get`): 列出台股四個 AI 題材（AI 伺服器供應鏈、半導體先進製程與封裝設備、液冷散熱、CPO 共同封裝光學）的成分股數與今日漲跌摘要。
- **取得某個台股題材的概念股名單** (`tools.stock_get_theme_stocks.get`): 取得某個台股題材的概念股名單：代號、名稱、上市或上櫃、在供應鏈做什麼、最新收盤價與漲跌幅，附分類依據出處。
- **查詢台股高股息 ETF** (`tools.stock_get_etf_dividends.get`): 查詢台股高股息 ETF（0056、00878、00919、00929、00713、00940 等）每期配息、除息日、發放日。
- **用歷史配息機械式推算高股息 ETF 的 2027 年配息區間與估算殖利率** (`tools.stock_estimate_etf_dividend_2027.get`): 用歷史配息機械式推算高股息 ETF 的 2027 年配息區間與估算殖利率（近 12 個月合計 vs 最近一期年化）。不是投資建議。
- **台股即時行情** (`tools.stock_get_tw_market_quotes.get`): 台股即時行情：加權指數、櫃買指數、權值股與熱門 ETF（證交所基本市況報導，盤中即時、可能略有延遲）。可指定任意台股代號（含上櫃、ETF）。
- **美股延遲報價** (`tools.stock_get_us_quotes.get`): 美股延遲報價（約 15 分鐘）：AI 晶片、雲端、伺服器、液冷、光通訊、高股息個股與 SPY、QQQ、SCHD、JEPI 等 ETF。
