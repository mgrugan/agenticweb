# com.fininfostation/tw-finance

Taiwan finance open data: ETF, funds, TAIEX, sentiment, business climate, FX. Free & read-only.

Hosted MCP server `https://fininfostation.com/mcp`, listed in the official MCP registry as `com.fininfostation/tw-finance`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **搜尋本站 ETF、個股、基金與資料集** (`finance.tw_finance_search.search`): 以一段查詢字串搜尋本站的 ETF、台股、基金與資料集，回傳可引用的清單（id／title／url）。id 可交給 fetch 取完整內容。A single query string; returns citable results for Taiwan ETFs, stocks, funds and datasets.
- **台股市場總覽** (`finance.tw_finance_taiwan_market_overview.get`): 台灣加權指數（TAIEX）最新官方收盤、市場廣度（漲跌家數）、台股情緒分數、台指選擇權 Put/Call 比一次取得。Taiwan market snapshot: TAIEX close, breadth, sentiment, PCR.
- **基金查詢** (`finance.tw_finance_fund_lookup.search`): 以代號或名稱關鍵字查台灣可銷售基金（境內投信/境外/期信）：最新淨值/淨值日/幣別/類型/總代理/今年以來報酬。Search Taiwan-distributed funds by code or name keyword.
- **市場情緒** (`finance.tw_finance_market_sentiment.get`): 台股情緒綜合分數（本站自製中性參考、含分項）。不含美股 CNN Fear & Greed（站主裁決不透過 MCP 再散布 CNN 資料，見 /us-sentiment 的公開指標原始值）。Taiwan market sentiment (self-made neutral reference); no CNN F&G.
- **景氣對策信號** (`finance.tw_finance_business_climate.get`): 國發會景氣燈號：最新月燈號/綜合分數/9 項構成指標逐項檢查值與分數/下期發布日（官方預告）。NDC business climate signal with all 9 components.
- **匯率** (`finance.tw_finance_fx_rates.get`): 主要貨幣即期匯率（多源交叉：ECB/台銀）含當日與近 1 週/1 月/3 月變化；可指定 pair（如 USD/TWD）。Spot FX rates with multi-period changes.
