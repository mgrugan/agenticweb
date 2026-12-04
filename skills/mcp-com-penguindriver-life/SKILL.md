# 生活即時查詢

生活即時查詢：油價、統一發票、國定假日、樂透。台灣繁體中文 MCP 工具。

Hosted MCP server `https://life.penguindriver.com/mcp`, listed in the official MCP registry as `com.penguindriver/life`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **取得台灣國定假日、連假與補班日** (`tools.life_get_holidays.get`): 取得台灣國定假日、連假與補班日（依人事行政總處辦公日曆），含今天是否放假、下一個連假。
- **取得台灣彩券大樂透、威力彩、今彩539 開獎號碼與各獎項獎金** (`tools.life_get_lottery_results.get`): 取得台灣彩券大樂透、威力彩、今彩539 開獎號碼與各獎項獎金。
- **取得台灣中油本週油價** (`tools.life_get_fuel_prices.get`): 取得台灣中油本週油價（92、95、98 無鉛汽油、酒精汽油、超級柴油，每公升新台幣）與比上週漲跌。
- **取得台灣統一發票中獎號碼** (`tools.life_get_invoice_numbers.get`): 取得台灣統一發票中獎號碼（特別獎、特獎、頭獎）與領獎期間。
- **颱風或天災時查詢台灣各縣市是否停班停課** (`tools.life_get_work_school_closures.get`): 颱風或天災時查詢台灣各縣市是否停班停課（行政院人事行政總處公告）。使用者問「明天要上班嗎」「高雄停班停課」時使用。
- **查詢台灣停水、降壓公告** (`tools.life_get_water_outages.get`): 查詢台灣停水、降壓公告（台水＋北水）與水情枯旱預警。使用者問「我家附近會停水嗎」「鳳山停水」時使用。
